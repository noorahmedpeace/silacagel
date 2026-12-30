// Entry point of the live Worker (wrangler.jsonc "main"): the OpenNext worker,
// plus caching for resized pictures. OpenNext sends /_next/image without a
// Cache-Control header, so every visit downloaded and resized every picture
// again. A picture that changes needs a new file name, or up to a week.
// Prerendered pages are streamed from asset files first (static-pages.js), which
// keeps a visit far below the Worker CPU limit; OpenNext answers everything else.
import site from "./.open-next/worker.js";
import staticPages from "./.open-next/static-pages.json";
import { serveStaticPage } from "./static-pages.js";

const WEEK = "public, max-age=604800, stale-while-revalidate=86400";

/** Pictures differ by the formats a browser accepts, and the edge cache ignores Vary. */
function pictureKey(url, request) {
  const accept = request.headers.get("Accept") || "";
  const key = new URL(url);
  key.searchParams.set("as", accept.includes("image/avif") ? "avif" : accept.includes("image/webp") ? "webp" : "plain");
  return new Request(key, { method: "GET" });
}

const worker = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const page = await serveStaticPage(request, url, env, staticPages);
    if (page) return page;
    if (request.method !== "GET" || url.pathname !== "/_next/image") return site.fetch(request, env, ctx);

    const key = pictureKey(url, request);
    const cached = await caches.default.match(key);
    if (cached) return cached;

    const fresh = await site.fetch(request, env, ctx);
    if (fresh.status !== 200) return fresh;
    const picture = new Response(fresh.body, fresh);
    if (!picture.headers.has("Cache-Control")) picture.headers.set("Cache-Control", WEEK);
    ctx.waitUntil(caches.default.put(key, picture.clone()));
    return picture;
  },
};

export default worker;
