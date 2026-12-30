// Streams prerendered pages straight from the asset files that
// scripts/export-static-pages.mjs writes, without parsing or hashing them.
const VARY = "rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch";
const APEX = "drygelworld.com";

/** Which stored file answers this request, or null when OpenNext has to. */
export function pickFile(request, url, pages) {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  if (url.hostname === APEX) return null;
  const page = Object.hasOwn(pages, url.pathname) ? pages[url.pathname] : null;
  if (!page) return null;
  const { headers } = request;
  if (headers.has("next-action") || headers.has("x-prerender-revalidate")) return null;
  if ((headers.get("cookie") || "").includes("__prerender_bypass")) return null;

  if (page.file) return { name: `${page.id}.body`, headers: page.headers };
  if (headers.get("rsc") !== "1")
    return { name: `${page.id}.page`, headers: { ...page.headers, "content-type": "text/html; charset=utf-8", vary: VARY } };

  const rsc = { ...page.headers, "content-type": "text/x-component", vary: VARY };
  const segment = headers.get("next-router-segment-prefetch");
  if (segment === null) return { name: `${page.id}.rsc`, headers: rsc };
  const n = page.segments.indexOf(segment);
  if (n < 0) return null;
  return { name: `${page.id}.${n}.segment`, headers: { ...rsc, "x-nextjs-prerender": "1", "x-nextjs-postponed": "2" } };
}

/** True when the address fits a [slug] route but no such page was built and no redirect covers it. */
export function isMissing(request, url, manifest) {
  if (request.method !== "GET" && request.method !== "HEAD") return false;
  if (url.hostname === APEX || request.headers.has("rsc") || request.headers.has("next-action")) return false;
  const path = url.pathname;
  // Files, trailing slashes and server routes keep their own handling.
  if (path.includes(".") || path.endsWith("/") || /^\/(api|admin|_next|cdn-cgi)(\/|$)/.test(path)) return false;
  if (Object.hasOwn(manifest.pages, path) || manifest.known.includes(path)) return false;
  const fits = (sources) => sources.some((source) => new RegExp(source).test(path));
  return fits(manifest.missing) && !fits(manifest.moved);
}

async function serveMissing(request, url, env, manifest) {
  const stored = await env.ASSETS.fetch(new URL("/cdn-cgi/_pages/missing.page", url), { method: request.method });
  if (stored.status !== 200) return null;
  const headers = new Headers(manifest.headers);
  headers.set("content-type", "text/html; charset=utf-8");
  headers.set("cache-control", "private, no-cache, no-store, max-age=0, must-revalidate");
  headers.set("x-static-page", "1");
  return new Response(stored.body, { status: 404, headers });
}

export async function serveStaticPage(request, url, env, manifest) {
  if (isMissing(request, url, manifest)) return serveMissing(request, url, env, manifest);
  const file = pickFile(request, url, manifest.pages);
  if (!file) return null;

  const ask = new Headers();
  const known = request.headers.get("if-none-match");
  if (known) ask.set("if-none-match", known);
  const stored = await env.ASSETS.fetch(new URL(`/cdn-cgi/_pages/${file.name}`, url), { method: request.method, headers: ask });
  if (stored.status !== 200 && stored.status !== 304) return null;

  const headers = new Headers(manifest.headers);
  for (const [key, value] of Object.entries(file.headers)) headers.set(key, value);
  for (const rule of manifest.queryRules)
    if (rule.path === url.pathname && url.searchParams.has(rule.query))
      for (const [key, value] of rule.headers) headers.set(key, value);
  headers.set("cache-control", "public, max-age=0, must-revalidate");
  const etag = stored.headers.get("etag");
  if (etag) headers.set("etag", etag);
  headers.set("x-static-page", "1");
  return new Response(stored.body, { status: stored.status, headers });
}
