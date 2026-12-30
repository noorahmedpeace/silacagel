import { describe, expect, it } from "vitest";
import { pickFile, serveStaticPage } from "../../static-pages.js";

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

  it("keeps the security headers, passes 304 through and falls back when a file is missing", async () => {
    const manifest = { headers: [["X-Frame-Options", "SAMEORIGIN"]], pages };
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
