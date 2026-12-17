// Model providers behind one interface, so the model or vendor can change without touching the Worker.

import { forFaq, questionOf } from "../../src/lib/concierge.ts";
import { replySchema } from "./prompt.ts";

export type Env = {
  /** "anthropic" (needs ANTHROPIC_API_KEY, a Worker secret) or "mock" (local tests: no network, no cost). */
  PROVIDER?: string;
  ANTHROPIC_API_KEY?: string;
  MODEL?: string;
  /** Comma-separated origins allowed to call the Worker, e.g. https://glaecier.com */
  ALLOWED_ORIGINS?: string;
  /** "none" (default) or "metadata": status, latency and token counts – never the question or answer. */
  LOG_LEVEL?: string;
  /** Cloudflare Rate Limiting binding (wrangler.toml). */
  RATE_LIMITER?: { limit(o: { key: string }): Promise<{ success: boolean }> };
};

export type Answer = { reply: unknown; usage?: Record<string, number> };
export type Provider = { answer(input: { system: string; question: string; locale: string }): Promise<Answer | null> };

/** Local testing only: answers with the top FAQ match's question, citing it – clearly not a real model. */
export const mockProvider: Provider = {
  async answer({ question }) {
    const r = forFaq(question.toLowerCase().includes("sauna") ? "sauna-rules" : "try-without-membership");
    return { reply: { answer: `[mock] See: ${questionOf(r.answer!)}`, sourceIds: [r.answer], actions: [], escalate: false } };
  },
};

/** Claude Haiku via the official SDK (installed in worker/ only: see README). */
export function anthropicProvider(env: Env): Provider {
  return {
    async answer({ system, question, locale }) {
      // Loaded on first use, so tests and the mock need no SDK.
      const { default: Anthropic } = await import("@anthropic-ai/sdk");
      const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, maxRetries: 1, timeout: 12_000 });
      const res = await client.messages.create({
        model: env.MODEL ?? "claude-haiku-5-5",
        max_tokens: 2048,
        output_config: { effort: "low", format: { type: "json_schema", schema: replySchema } },
        // Same bytes every request → cached (cache reads are billed at a fraction of input).
        system: [{ type: "text", text: system, cache_control: { type: "ephemeral" } }],
        messages: [{ role: "user", content: `<locale>${locale}</locale>\n<question>\n${question}\n</question>` }],
      });
      if (res.stop_reason !== "end_turn") return null; // refusal, max_tokens …: fall back to the deterministic reply
      const text = res.content.find((b: { type: string }) => b.type === "text") as { text: string } | undefined;
      const usage = { input: res.usage.input_tokens, output: res.usage.output_tokens, cacheRead: res.usage.cache_read_input_tokens ?? 0, cacheWrite: res.usage.cache_creation_input_tokens ?? 0 };
      return text ? { reply: JSON.parse(text.text), usage } : null;
    },
  };
}

/** Explicit choice only: a missing key or provider is an error (the browser then falls back), never a silent mock. */
export function providerFor(env: Env): Provider {
  if (env.PROVIDER === "mock") return mockProvider;
  if (env.PROVIDER === "anthropic" && env.ANTHROPIC_API_KEY) return anthropicProvider(env);
  throw new Error("No provider configured");
}
