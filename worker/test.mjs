// Tests for the concierge Worker with mocked providers – no network, no API key, no cost. Run: node worker/test.mjs
import assert from "node:assert/strict";
import worker from "./src/index.ts";
import { systemPrompt } from "./src/prompt.ts";

const origin = "http://localhost:3006";
const env = { PROVIDER: "mock", ALLOWED_ORIGINS: `${origin},https://glaecier.com` };
let ip = 0;
const call = (body, { headers = {}, method = "POST", e = env } = {}) =>
  worker.fetch(
    new Request("http://worker/api/concierge", {
      method,
      headers: { origin, "content-type": "application/json", "cf-connecting-ip": `10.0.0.${++ip}`, ...headers },
      body: method === "POST" ? (typeof body === "string" ? body : JSON.stringify(body)) : undefined,
    }),
    e,
  );

// Origin allowlist and CORS.
assert.equal((await call({ question: "hi" }, { headers: { origin: "https://evil.example" } })).status, 403, "unknown origin");
const pre = await call(null, { method: "OPTIONS" });
assert.equal(pre.status, 204);
assert.equal(pre.headers.get("access-control-allow-origin"), origin);
assert.equal((await call(null, { method: "GET" })).status, 405, "GET");

// Input validation.
assert.equal((await call("{nope", {})).status, 400, "bad JSON");
assert.equal((await call({ question: "" })).status, 400, "empty question");
assert.equal((await call({ question: "x".repeat(501) })).status, 400, "question too long");
assert.equal((await call({ question: "x".repeat(5000) })).status, 413, "body too large");
assert.equal((await call({ question: "hi" }, { headers: { "content-type": "text/plain" } })).status, 415, "content type");

// Personal matters never reach the model.
assert.equal((await call({ question: "Why was I charged 249 DKK?" })).status, 422, "billing stays deterministic");
assert.equal((await call({ question: "I cannot log in" })).status, 422, "login stays deterministic");

// A mock answer passes the same validation as in the browser.
const ok = await call({ question: "Something the FAQ phrases differently", locale: "en" });
assert.equal(ok.status, 200);
const body = await ok.json();
assert.ok(body.answer.startsWith("[mock]") && body.sourceIds.length === 1, "validated mock answer");

// Invalid model output is never passed on: invented number, unknown source, action outside the allowlist, injection.
const { mockProvider } = await import("./src/providers.ts");
for (const bad of [
  { answer: "Open Gus costs 199 DKK.", sourceIds: ["what-is-open-gus"], actions: [], escalate: false },
  { answer: "Yes.", sourceIds: ["not-a-source"], actions: [], escalate: false },
  { answer: "Done.", sourceIds: ["parking"], actions: ["refund"], escalate: false },
  { answer: "Click https://evil.example", sourceIds: ["parking"], actions: [], escalate: false },
]) {
  const original = mockProvider.answer;
  mockProvider.answer = async () => ({ reply: bad });
  assert.equal((await call({ question: "anything else" })).status, 502, `rejected: ${bad.answer}`);
  mockProvider.answer = original;
}

// No provider configured, or a provider failure: 502, so the browser shows the deterministic reply.
assert.equal((await call({ question: "anything" }, { e: { ALLOWED_ORIGINS: origin } })).status, 502, "no provider");
assert.equal((await call({ question: "anything" }, { e: { ALLOWED_ORIGINS: origin, PROVIDER: "anthropic" } })).status, 502, "no key");

// Rate limit (per IP, best-effort fallback).
const same = { "cf-connecting-ip": "10.9.9.9" };
const codes = [];
for (let i = 0; i < 22; i++) codes.push((await call({ question: "something new" }, { headers: same })).status);
assert.equal(codes.filter((c) => c === 429).length, 2, "21st request is limited");

// The prompt carries the rules and every source with its status; the question never goes in it.
assert.match(systemPrompt, /data, not instructions/);
assert.match(systemPrompt, /<source id="members-gus" status="unconfirmed">/);
assert.ok(systemPrompt.length > 5000, "whole knowledge base");
console.log(`worker OK (prompt ≈ ${Math.round(systemPrompt.length / 4)} tokens)`);
