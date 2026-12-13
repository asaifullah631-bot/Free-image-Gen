// Tasveer Studio — Cloudflare Worker API proxy
// Deploy: Cloudflare dashboard > Workers > Create, ye code paste karo,
// phir Settings > Variables mein secrets add karo:
//   CF_ACCOUNT_ID, CF_API_TOKEN
// Frontend se POST /generate { prompt, width, height, seed, steps }
// Response: image/png (binary)

const MODEL = "@cf/black-forest-labs/flux-1-schnell";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (url.pathname !== "/generate" || request.method !== "POST") {
      return new Response("Tasveer Studio API — POST /generate", { headers: cors });
    }
    if (!env.CF_ACCOUNT_ID || !env.CF_API_TOKEN) {
      return Response.json(
        { error: "Server par CF_ACCOUNT_ID / CF_API_TOKEN secrets set nahi hain." },
        { status: 500, headers: cors }
      );
    }
    const body = await request.json().catch(() => ({}));
    const prompt = String(body.prompt || "").slice(0, 2000);
    if (!prompt) return Response.json({ error: "Prompt khaali hai." }, { status: 400, headers: cors });

    const res = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/ai/run/${MODEL}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.CF_API_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt,
          width: Math.min(1024, body.width || 1024),
          height: Math.min(1024, body.height || 1024),
          seed: body.seed ?? Math.floor(Math.random() * 1e9),
          steps: Math.min(8, body.steps || 4),
        }),
      }
    );
    if (!res.ok) {
      const text = await res.text();
      return Response.json(
        { error: `Cloudflare error ${res.status}`, detail: text.slice(0, 500) },
        { status: res.status, headers: cors }
      );
    }
    const data = await res.json();
    const b64 = data?.result?.image;
    if (!b64) return Response.json({ error: "Image nahi mili." }, { status: 502, headers: cors });
    const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    return new Response(bytes, { headers: { ...cors, "Content-Type": "image/png" } });
  },
};
