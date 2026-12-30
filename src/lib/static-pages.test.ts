import { describe, expect, it } from "vitest";
import { isMissing, pickFile, serveStaticPage } from "../../static-pages.js";

const pages = {
  "/pricing": { id: 7, segments: ["/_tree", "/pricing/__PAGE__"], headers: { "x-nextjs-stale-time": "300" } },
  "/sitemap.xml": { id: 8, file: true, headers: { "content-type": "application/xml" } },
};
const HOST = "https://www.drygelworld.com";
const pick = (path: string, headers: Record<string, string> = {}, method = "GET", host = HOST) =>
  pickFile(new Request(host + path, { method, headers }), new URL(host + path), pages);

describe("static pages in the Worker", () => {
  it("picks the HTML for a visit, with or without a query string", () => {
    expect(pick("/pricing")?.name).toBe("7.page");
    expect(pick("/pricing?utm_source=x")?.headers["content-type"]).toContain("text/html");
    expect(pick("/sitemap.xml")?.headers["content-type"]).toBe("application/xml");
  });

  it("answers the router with the payload or the exact segment it asked for", () => {
    expect(pick("/pricing", { rsc: "1" })?.name).toBe("7.rsc");
    const segment = pick("/pricing", { rsc: "1", "next-router-segment-prefetch": "/pricing/__PAGE__" });
    expect(segment?.name).toBe("7.1.segment");
    expect(segment?.headers["x-nextjs-postponed"]).toBe("2");
    expect(pick("/pricing", { rsc: "1", "next-router-segment-prefetch": "/other" })).toBeNull();
  });

  it("leaves everything else to OpenNext", () => {
    expect(pick("/pricing", {}, "POST")).toBeNull();
    expect(pick("/pricing", {}, "GET", "https://drygelworld.com")).toBeNull();
    expect(pick("/pricing/")).toBeNull();
    expect(pick("/constructor")).toBeNull();
    expect(pick("/pricing", { cookie: "__prerender_bypass=1" })).toBeNull();
  });

  it("knows a missing page from a redirect, a server route and a file", () => {
    const manifest = { pages, missing: ["^/([^/]+?)(?:/)?$", "^/blog/([^/]+?)(?:/)?$"], known: ["/bulk-sales"], moved: ["^/old-page$"] };
    const missing = (path: string, headers: Record<string, string> = {}) =>
      isMissing(new Request(HOST + path, { headers }), new URL(HOST + path), manifest);
    expect(["/nope", "/blog/nope"].map((path) => missing(path))).toEqual([true, true]);
    const kept = ["/pricing", "/old-page", "/bulk-sales", "/admin", "/api/chat", "/icon.svg", "/nope/", "/_next/image"];
    expect(kept.filter((path) => missing(path))).toEqual([]);
    expect(missing("/nope", { rsc: "1" })).toBe(false);
  });

  it("adds a query rule's headers only when the query is there", async () => {
    const queryRules = [{ path: "/pricing", query: "rwg_token", headers: [["X-Robots-Tag", "noindex, follow"]] }];
    const manifest = { headers: [], pages, queryRules, missing: [], known: [], moved: [] };
    const env = { ASSETS: { fetch: async () => new Response("hi") } };
    const robots = async (path: string) => {
      const answer = await serveStaticPage(new Request(HOST + path), new URL(HOST + path), env, manifest);
      return answer?.headers.get("x-robots-tag");
    };
    expect(await robots("/pricing?rwg_token=1")).toBe("noindex, follow");
    expect(await robots("/pricing")).toBeNull();
  });

  it("keeps the security headers, passes 304 through and falls back when a file is missing", async () => {
    const manifest = { headers: [["X-Frame-Options", "SAMEORIGIN"]], pages, queryRules: [], missing: [], known: [], moved: [] };
    const ask = (status: number) => {
      const request = new Request(`${HOST}/pricing`, { headers: { "if-none-match": '"a"' } });
      const env = { ASSETS: { fetch: async () => new Response(status === 200 ? "hi" : null, { status, headers: { etag: '"a"' } }) } };
      return serveStaticPage(request, new URL(request.url), env, manifest);
    };
    const ok = await ask(200);
    expect([ok?.status, ok?.headers.get("x-frame-options"), ok?.headers.get("etag")]).toEqual([200, "SAMEORIGIN", '"a"']);
    expect((await ask(304))?.status).toBe(304);
    expect(await ask(404)).toBeNull();
  });
});
