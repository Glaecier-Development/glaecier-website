# Concierge AI backend (phase 2) – not deployed

The website concierge (`src/components/ui/Concierge.tsx`) works without this: every answer is deterministic, from the
approved FAQ (`src/content/faq.ts`), the live opening-hours API and the live booking calendar. This Worker adds AI
answers **only** for questions no approved answer matched well. The browser calls it only when
`NEXT_PUBLIC_CONCIERGE_API` is set at build time; unset (today) means no AI at all.

## How it works

```
browser ──(deterministic answer found?)──yes──▶ FAQ answer / live hours / calendar / Community handoff
   │ no, and NEXT_PUBLIC_CONCIERGE_API set
   ▼
Worker: origin allowlist → rate limit → validate { question ≤ 500 chars, locale } → personal topic? 422
   → provider (Claude Haiku, cached system prompt = rules + whole FAQ with statuses, JSON-schema output)
   → parseAiReply (plain text, ≥1 real FAQ source, allowlisted actions, no number absent from the cited sources)
   → { answer, sourceIds, actions, escalate }
browser: parseAiReply again → shown as "AI assistant" with its sources; any failure → deterministic reply
```

- **No secrets in the browser**: the API key is a Worker secret. The browser only knows the Worker URL.
- **Data minimisation**: the browser sends the current question and locale only – no history, no identifiers. The
  Worker stores nothing; `LOG_LEVEL=metadata` logs status, latency and token counts, never the question or answer.
  (Anthropic's API retention applies to what is sent; review it before launch.)
- **Prompt injection**: the question is wrapped as data in the user turn; the rules sit in the system prompt; the
  output is schema-constrained and re-validated twice; the model can trigger nothing – actions are allowlisted links.
- **Provider abstraction**: `src/providers.ts` – `anthropicProvider` (official SDK, `claude-haiku-5-5`, effort `low`)
  and `mockProvider` (tests). A missing provider or key is an error, so the browser falls back – never a silent mock.

## Run locally

```bash
node worker/test.mjs                 # tests, mocked – no network, no key (also part of npm test)
node worker/dev.mjs                  # mock Worker on http://localhost:8787
```

To try it with the site: build or run the site with `NEXT_PUBLIC_CONCIERGE_API=http://localhost:8787`. Mock answers
start with `[mock]` – never enable that on a review or public server.

## Going live (each step needs the owner's approval)

1. `cd worker && npm install` (adds `@anthropic-ai/sdk` and `wrangler`).
2. Anthropic API key from the Claude Console (an organisation account for Glaecier), with a monthly spend limit.
3. Cloudflare account → `npx wrangler secret put ANTHROPIC_API_KEY` → check `wrangler.toml` (allowed origins, the
   Rate Limiting binding syntax against Cloudflare's current docs) → `npx wrangler deploy`.
4. Build the site with `NEXT_PUBLIC_CONCIERGE_API=https://<worker>.workers.dev` (or a route on glaecier.com).
5. Run a small, paid evaluation with real visitor questions before switching it on for everyone.

## Estimated running cost

Claude Haiku 5.5: $0.10 / $0.50 per million input / output tokens; cache reads are about a tenth of the input price.
Per AI answer: ~6–7k cached system tokens, ~50 question tokens, ~200–400 output tokens (incl. brief thinking)
→ roughly **$0.0003** (≈ 0.002 DKK); the first request after 5 idle minutes rewrites the cache (≈ $0.001).
1,000 AI answers a month ≈ **$0.30–1**. Most questions never reach the AI (the FAQ answers them).

Cloudflare Workers: free plan up to 100,000 requests a day; the paid plan is $5 a month. Check whether the Rate
Limiting binding is included on the plan chosen.
