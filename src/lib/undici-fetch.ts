// Stand-in for the "undici" package, wired up in next.config.ts. Only
// @vercel/blob imports it, for `fetch`. The real one opens raw TLS sockets,
// which Cloudflare Workers does not support, so every lead save failed there.
// The platform's own fetch works on both Workers and Node. (@vercel/blob ships
// the same swap for browsers.)
export const fetch: typeof globalThis.fetch = (...args) => globalThis.fetch(...args);
