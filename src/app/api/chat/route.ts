// POST /api/chat, grounded, streamed answer from the DryGelWorld knowledge base.
// Same-origin with the site, so no CORS needed.
import { after } from "next/server";
import { SYSTEM_PROMPT, businessInfo } from "@/lib/drybot/prompt";
import { retrieve } from "@/lib/drybot/retrieve";
import { clientIp, isSameSiteOrigin } from "@/lib/request-guard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

type Msg = { role: string; content: string };

// Abuse limits. Every message costs free-tier quota on up to three providers,
// and a scripted flood exhausting them is exactly the September failure mode
// (every visitor reads the fallback line behind an HTTP 200). A real visitor
// types a few short questions; these limits never touch one.
const MAX_MESSAGE_CHARS = 2000;
const MAX_TOTAL_CHARS = 8000;
const CHATS_PER_WINDOW = 30;
const WINDOW_MS = 60 * 60 * 1000;
const FIRST_BYTE_MS = 12_000;

// Per-instance, in memory: free, adds no latency, and resets on cold start.
// Not a global ceiling, but it stops one client hammering one instance, which
// is how a quota drain looks. Pruned so it cannot grow without bound.
const hits = new Map<string, { n: number; since: number }>();
function chatAllowed(ip: string): boolean {
  const now = Date.now();
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (now - v.since > WINDOW_MS) hits.delete(k);
  }
  const h = hits.get(ip);
  if (!h || now - h.since > WINDOW_MS) {
    hits.set(ip, { n: 1, since: now });
    return true;
  }
  h.n += 1;
  return h.n <= CHATS_PER_WINDOW;
}

// Two OpenAI-compatible providers, tried in order: Cerebras first (higher free
// limits, stronger model), Groq second. Both keys are set in production.
//
// Why a list and not one URL: on 2026-09-02 Cerebras began answering every call
// with 402 payment_required (free quota exhausted). With a single provider and
// no fallback, every visitor who opened DryBot read "I'm having a brief
// technical hiccup" - behind an HTTP 200, so nothing alerted. The chatbot is
// the only floating element on every page; one vendor's quota must not take it
// down. A provider that fails hands off to the next; only when all fail does
// the visitor see the fallback line.
type Provider = { name: string; url: string; model: string; key: string };
// Order = who answers first. Reordered 29 Sep 2026 after the 27-day outage
// post-mortem (two retired model names, never bad keys):
//   1. Groq first - the proven serving leg (openai/gpt-oss-120b, free tier),
//      and putting a DEAD provider first taxed every single chat with a
//      wasted round-trip before the real answer started.
//   2. Gemini second - key valid, gemini-flash-latest ALIAS so Google's next
//      model retirement cannot 404 this leg; free tier throws occasional 503
//      "high demand", which hands off cleanly.
//   3. Cerebras last - 402 quota-dead since 2 Sep; kept because the key
//      costs nothing and revives by itself if billing/quota ever returns.
// All three are free tiers. If the hiccup line ever returns, re-add the
// runtime probe from the 29-Sep debugging (git log route.ts) before trusting
// sampled Hobby logs.
const PROVIDERS: Provider[] = (
  [
    {
      name: "groq",
      url: "https://api.groq.com/openai/v1/chat/completions",
      model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",
      key: process.env.GROQ_API_KEY || "",
    },
    {
      // First of the two Gemini legs since 27 Dec 2026: the bigger model kept
      // answering 503 "high demand", which cost visitors 9 to 16 seconds or
      // the hiccup line. Same key, separate capacity.
      name: "gemini-lite",
      url: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
      model: "gemini-flash-lite-latest",
      key: process.env.GEMINI_API_KEY || "",
    },
    {
      name: "gemini",
      url: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
      model: process.env.GEMINI_CHAT_MODEL || "gemini-flash-latest",
      key: process.env.GEMINI_API_KEY || "",
    },
    {
      name: "cerebras",
      url: "https://api.cerebras.ai/v1/chat/completions",
      model: process.env.CEREBRAS_MODEL || "gpt-oss-120b",
      key: process.env.CEREBRAS_API_KEY || "",
    },
  ] as Provider[]
).filter((p) => p.key.length > 0);


// Fire a conversation log to a Google Sheet webhook (CHAT_LOG_URL), best-effort
// and time-bounded so it never slows the chat. No-op if the env var is unset.
async function logConversation(payload: {
  session: string; question: string; answer: string; sources: string[]; fellBack: boolean;
}) {
  const url = process.env.CHAT_LOG_URL;
  if (!url) return;
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 1500);
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "chat",
        time: new Date().toISOString(),
        session: payload.session,
        question: payload.question,
        answer: payload.answer.slice(0, 3000),
        sources: payload.sources,
        unanswered: payload.fellBack,
      }),
      signal: ctrl.signal,
    });
    clearTimeout(t);
  } catch {
    /* logging is best-effort */
  }
}

export async function POST(req: Request) {
  if (!isSameSiteOrigin(req.headers)) {
    return new Response(JSON.stringify({ error: "forbidden" }), { status: 403 });
  }
  if (!chatAllowed(clientIp(req.headers))) {
    return new Response(JSON.stringify({ error: "rate limited" }), { status: 429 });
  }

  const body = (await req.json().catch(() => ({}))) as { messages?: Msg[]; session?: string };
  // Keep only well-formed turns, each capped, and the whole history capped.
  const messages: Msg[] = [];
  let total = 0;
  for (const m of (Array.isArray(body.messages) ? body.messages : []).slice(-12).reverse()) {
    if (!m || typeof m.content !== "string" || (m.role !== "user" && m.role !== "assistant")) continue;
    const content = m.content.slice(0, MAX_MESSAGE_CHARS);
    if (total + content.length > MAX_TOTAL_CHARS) break;
    total += content.length;
    messages.unshift({ role: m.role, content });
  }
  const session = typeof body.session === "string" ? body.session.slice(0, 80) : "";
  const last = [...messages].reverse().find((m) => m.role === "user");
  if (!last) return new Response(JSON.stringify({ error: "no user message" }), { status: 400 });

  const chunks = retrieve(last.content, 3);
  const sources = [...new Set(chunks.map((c) => c.url))];
  const context = [
    businessInfo(),
    ...chunks.map((c, i) => `[Source ${i + 1}, ${c.url}]\n${c.text}`),
  ].join("\n\n");
  const userText =
    "SOURCE DOCUMENTS FROM drygelworld.com, answer factual questions using ONLY these, and name the page(s) you used:\n\n" +
    `${context}\n\n---\nVisitor question: ${last.content}`;
  const priorTurns = messages.slice(0, messages.length - 1).map((m) => ({
    role: m.role === "assistant" ? "assistant" : "user",
    content: typeof m.content === "string" ? m.content : "",
  }));

  // `model` is added per provider at call time - each vendor names its own.
  const payload = {
    stream: true,
    temperature: 0.2,
    max_tokens: 2048,
    messages: [{ role: "system", content: SYSTEM_PROMPT }, ...priorTurns, { role: "user", content: userText }],
  };

  // Log the conversation AFTER the response is sent, never block the chat on it.
  let logData: Parameters<typeof logConversation>[0] | null = null;
  let signalLogReady: () => void = () => {};
  const logReady = new Promise<void>((resolve) => {
    signalLogReady = resolve;
  });
  after(logReady.then(() => (logData ? logConversation(logData) : undefined)));

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (o: unknown) => controller.enqueue(encoder.encode(`data: ${JSON.stringify(o)}\n\n`));
      try {
        let gres: Response | null = null;
        let lastStatus = 0;
        let served: Provider | null = null;
        // Each provider gets the 429 back-off it always had; any other failure
        // (402 quota, 401 key, 404 model, 5xx) hands straight to the next one.
        outer: for (const p of PROVIDERS) {
          for (let attempt = 0; ; attempt++) {
            // A provider that has not started answering in time is treated as
            // down. The limit ends with the first byte, never mid-answer.
            const limit = new AbortController();
            const timer = setTimeout(() => limit.abort(), FIRST_BYTE_MS);
            try {
              gres = await fetch(p.url, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${p.key}` },
                body: JSON.stringify({ ...payload, model: p.model }),
                signal: limit.signal,
              });
            } catch (error) {
              gres = null;
              lastStatus = 504;
              console.error(`LLM no answer [${p.name} ${p.model}]:`, String(error));
              break;
            } finally {
              clearTimeout(timer);
            }
            if (gres.ok && gres.body) {
              served = p;
              break outer;
            }
            lastStatus = gres.status;
            const errText = await gres.text().catch(() => "");
            // Provider name in the log line: a stale "Groq" prefix once sent a
            // debugging session hunting the wrong API key.
            console.error(`LLM error [${p.name} ${p.model}]:`, gres.status, errText);
            if (gres.status === 429 && attempt < 2) {
              const m = errText.match(/try again in ([0-9.]+)s/);
              await new Promise((r) => setTimeout(r, m ? Math.min(6000, Math.ceil(parseFloat(m[1]) * 1000) + 300) : 3000));
              continue;
            }
            // "High demand" usually clears within a second or two.
            if (gres.status === 503 && attempt < 1) {
              await new Promise((r) => setTimeout(r, 1200));
              continue;
            }
            break; // this provider is out for this request; try the next
          }
        }
        if (!served || !gres || !gres.body) {
          send({
            text:
              lastStatus === 429
                ? "We're getting a lot of requests right now, please try again in a few seconds. Meanwhile you can reach our sales team on WhatsApp/phone +92 333 022 3337 or email sales@drygelworld.com."
                : "I'm having a brief technical hiccup. Please try again shortly, or contact sales@drygelworld.com / WhatsApp +92 333 022 3337.",
          });
          send({ done: true });
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          // Log the question even when every provider failed, so tracking still works.
          logData = {
            session,
            question: last.content,
            answer: lastStatus === 429 ? "(rate-limited, fallback shown)" : `(error ${lastStatus || "no-provider"}, all providers failed)`,
            sources: [],
            fellBack: true,
          };
          return; // finally closes the stream
        }
        if (served.name !== PROVIDERS[0]?.name) {
          console.warn(`LLM served by fallback provider [${served.name}]`);
        }

        let answer = "";
        let buf = "";
        const reader = gres.body!.getReader();
        const dec = new TextDecoder();
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buf += dec.decode(value, { stream: true });
          const lines = buf.split("\n");
          buf = lines.pop() || "";
          for (const line of lines) {
            const s = line.trim();
            if (!s.startsWith("data:")) continue;
            const p = s.slice(5).trim();
            if (p === "[DONE]") continue;
            try {
              const delta = JSON.parse(p).choices?.[0]?.delta?.content || "";
              if (delta) {
                answer += delta;
                send({ text: delta });
              }
            } catch {
              // ignore keep-alive / partial lines
            }
          }
        }
        if (sources.length && answer.trim()) send({ sources });
        send({ done: true });
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        const fellBack = /couldn't find this information in the DryGelWorld knowledge base/i.test(answer);
        logData = { session, question: last.content, answer, sources, fellBack };
      } catch (err) {
        console.error("chat error:", err);
        send({ error: true });
      } finally {
        controller.close();
        signalLogReady(); // fire the (non-blocking) log after the response
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
