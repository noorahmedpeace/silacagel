// Runs after `opennextjs-cloudflare build`. Copies every prerendered page out of
// the Next build into plain asset files, so custom-worker.js can stream them.
//
// Why: OpenNext keeps a page as one JSON file (HTML + RSC + segments, over 1 MB).
// Parsing and hashing it on every visit went over the Worker CPU limit, and on
// 31 Dec 2026 about half the pages answered "error code: 1102" or an empty 200.
//
// Files go under cdn-cgi/, which only the Worker's ASSETS binding can read, so
// no second public copy of a page exists.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const APP = ".next/server/app";
const OUT = ".open-next/assets/cdn-cgi/_pages";
const MANIFEST = ".open-next/static-pages.json";

const json = (file) => JSON.parse(readFileSync(file, "utf8"));
const routes = json(".next/prerender-manifest.json").routes;
const { headers, redirects, rewrites } = json(".next/routes-manifest.json");

// The Worker applies one set of headers to every page and knows no rewrites or
// middleware. Stop the build if that is no longer true, instead of serving wrongly.
if (headers.length !== 1 || headers[0].source !== "/:path*" || headers[0].has || headers[0].missing)
  throw new Error("next.config headers() has more than the site-wide rule: teach custom-worker.js about it first");
if ([rewrites].flat().some((r) => r?.source) || Object.values(rewrites).flat().length)
  throw new Error("next.config has rewrites: teach custom-worker.js about them first");
if (["middleware.ts", "proxy.ts", "src/middleware.ts", "src/proxy.ts"].some(existsSync))
  throw new Error("a middleware/proxy file exists: teach custom-worker.js about it first");

// Host redirects (apex to www) are left to OpenNext; every other redirect wins over a page.
const moved = redirects.filter((r) => !r.has && !r.missing).map((r) => new RegExp(r.regex));

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const pages = {};
let id = 0;
for (const [path, route] of Object.entries(routes)) {
  if (route.initialStatus && route.initialStatus !== 200) continue;
  if (route.initialRevalidateSeconds !== false) continue;
  if (moved.some((regex) => regex.test(path))) continue;

  const base = join(APP, path === "/" ? "index" : path);
  const meta = existsSync(`${base}.meta`) ? json(`${base}.meta`) : {};
  if (meta.status && meta.status !== 200) continue;
  const extra = Object.fromEntries(
    Object.entries(meta.headers ?? {}).filter(([key]) => !["x-next-cache-tags", "x-middleware-set-cookie"].includes(key)),
  );

  if (route.routeType === "route") {
    if (!existsSync(`${base}.body`)) continue;
    cpSync(`${base}.body`, join(OUT, `${id}.body`));
    pages[path] = { id: id++, file: true, headers: extra };
    continue;
  }
  if (!existsSync(`${base}.html`) || !existsSync(`${base}.rsc`)) continue;
  cpSync(`${base}.html`, join(OUT, `${id}.page`));
  cpSync(`${base}.rsc`, join(OUT, `${id}.rsc`));
  const segments = (meta.segmentPaths ?? []).filter((segment, n) => {
    const file = `${base}.segments${segment}.segment.rsc`;
    if (!existsSync(file)) throw new Error(`missing segment file ${file}`);
    cpSync(file, join(OUT, `${id}.${n}.segment`));
    return true;
  });
  pages[path] = { id: id++, segments, headers: extra };
}

const count = Object.keys(pages).length;
if (count < 200) throw new Error(`only ${count} pages exported, expected more than 200`);
writeFileSync(MANIFEST, JSON.stringify({ headers: headers[0].headers.map(({ key, value }) => [key, value]), pages }));
console.log(`static pages: ${count} of ${Object.keys(routes).length} prerendered routes`);
