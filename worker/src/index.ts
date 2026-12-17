// GLAECIER concierge – AI backend (phase 2). A Cloudflare Worker: POST { question, locale } → { answer, sourceIds,
// actions, escalate }. Not deployed: see worker/README.md. Answers only from the approved FAQ, checked by the same
// validator the browser uses (src/lib/concierge.ts). Stores nothing; logs at most metadata, never the question.

import { parseAiReply, reply } from "../../src/lib/concierge.ts";
import { systemPrompt } from "./prompt.ts";
import { providerFor, type Env } from "./providers.ts";

const maxBody = 4096;
const maxQuestion = 500;

// Best-effort per-isolate limit; production uses the Rate Limiting binding (RATE_LIMITER) when configured.
const windowMs = 60 * 1000;
const perWindow = 20;
const seen = new Map<string, number[]>();
function allowedLocally(key: string, now: number) {
  const recent = (seen.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= perWindow) return false;
  recent.push(now);
  seen.set(key, recent);
  if (seen.size > 10_000) seen.clear(); // shortcut: crude memory cap, fine for a best-effort fallback
  return true;
}

const json = (body: unknown, status: number, headers: Record<string, string>) => new Response(JSON.stringify(body), { status, headers: { ...headers, "content-type": "application/json" } });

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const started = Date.now();
    const origin = request.headers.get("origin") ?? "";
    const allowed = (env.ALLOWED_ORIGINS ?? "").split(",").map((o) => o.trim()).filter(Boolean);
    if (!allowed.includes(origin)) return json({ error: "origin" }, 403, {});
    const cors = { "access-control-allow-origin": origin, "access-control-allow-methods": "POST", "access-control-allow-headers": "content-type", "access-control-max-age": "86400", vary: "origin" };
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return json({ error: "method" }, 405, cors);

    const log = (status: number, extra: Record<string, unknown> = {}) => {
      if (env.LOG_LEVEL === "metadata") console.log(JSON.stringify({ status, ms: Date.now() - started, ...extra }));
    };

    const ip = request.headers.get("cf-connecting-ip") ?? "local";
    const limited = env.RATE_LIMITER ? !(await env.RATE_LIMITER.limit({ key: ip })).success : !allowedLocally(ip, started);
    if (limited) return log(429), json({ error: "rate" }, 429, { ...cors, "retry-after": "60" });

    if (!request.headers.get("content-type")?.includes("application/json")) return json({ error: "type" }, 415, cors);
    const raw = await request.text();
    if (raw.length > maxBody) return json({ error: "size" }, 413, cors);
    let body: { question?: unknown; locale?: unknown };
    try {
      body = JSON.parse(raw);
    } catch {
      return json({ error: "json" }, 400, cors);
    }
    const question = typeof body.question === "string" ? body.question.trim() : "";
    const locale = body.locale === "da" ? "da" : "en";
    if (!question || question.length > maxQuestion) return json({ error: "question" }, 400, cors);

    // Personal matters and questions the FAQ already answers are handled in the browser, never by the model.
    if (reply(question).kind === "escalate") return log(422), json({ error: "deterministic" }, 422, cors);

    try {
      const out = await providerFor(env).answer({ system: systemPrompt, question, locale });
      const checked = out && parseAiReply(out.reply);
      if (!checked) return log(502, { invalid: true, ...out?.usage }), json({ error: "unavailable" }, 502, cors);
      log(200, out.usage);
      return json({ answer: checked.answer, sourceIds: checked.sources, actions: checked.actions, escalate: checked.actions.includes("contact") }, 200, cors);
    } catch {
      log(502, { provider: "error" });
      return json({ error: "unavailable" }, 502, cors);
    }
  },
};

export default worker;
