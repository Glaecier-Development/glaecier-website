// Local server for the Worker with Node (no wrangler needed): node worker/dev.mjs → http://localhost:8787
// PROVIDER=mock (default) needs nothing. PROVIDER=anthropic needs ANTHROPIC_API_KEY and `npm install` in worker/ (billed).
import { createServer } from "node:http";
import worker from "./src/index.ts";

const env = {
  PROVIDER: process.env.PROVIDER ?? "mock",
  ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY,
  ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS ?? "http://localhost:3006,http://localhost:3000",
  LOG_LEVEL: "metadata",
};
const port = Number(process.env.PORT ?? 8787);

createServer(async (req, res) => {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const request = new Request(`http://localhost:${port}${req.url}`, { method: req.method, headers: req.headers, body: ["GET", "HEAD", "OPTIONS"].includes(req.method) ? undefined : Buffer.concat(chunks) });
  const response = await worker.fetch(request, env);
  res.writeHead(response.status, Object.fromEntries(response.headers));
  res.end(Buffer.from(await response.arrayBuffer()));
}).listen(port, () => console.log(`concierge worker (${env.PROVIDER}) on http://localhost:${port}`));
