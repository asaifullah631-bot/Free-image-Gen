# Tasveer Studio — Free AI Image Generator

Saif ka personal, multi-provider AI image generation tool. Ek hi studio UI ke
peechay saaray free providers aggregated hain, auto-fallback ke sath.

## Providers (priority order)
1. **Cloudflare Workers AI** — FLUX.1 schnell, main free engine
   (10,000 Neurons/day free ≈ 170 images/day at 1024x1024, card nahi chahiye)
2. **Pollinations** — zero-setup backup (legacy endpoint, size cap + pacing)
3. **Hugging Face / fal.ai / Replicate** — optional BYOK (apni key)
4. **ComfyUI (open source, self-host)** — apnay PC/GPU par, `http://127.0.0.1:8188`

> Sirf official APIs aur apnay accounts/keys use hotay hain. Kisi site ko
> scrape ya uski limits bypass nahi ki jatin.

## Chalana
- `index.html` browser mein kholo — Pollinations se foran image banegi.
- Best quality ke liye Settings mein apna Cloudflare Account ID + API Token
  daalo. Keys sirf tumharay browser ke localStorage mein rehti hain.
- Cloudflare par deploy karna ho to `worker.js` use karo (keys server-side
  secrets mein rakho, kabhi code mein hardcode mat karo).

## Files
- `index.html` — standalone studio UI + provider router
- `worker.js` — Cloudflare Worker API proxy template
- `docs/RESEARCH.md` — poori provider research aur roadmap
- `.env.example` — environment variables ki misaal (asal keys kabhi commit mat karo)

## Open-source tools jo is project mein joday gaye hain
- ComfyUI (GPL-3.0) — sab se powerful, FLUX support
- InvokeAI (Apache-2.0) — canvas / inpainting
- Fooocus (GPL-3.0) — sab se asaan, SDXL, 4GB VRAM
- AUTOMATIC1111 (AGPL-3.0) — legacy, FLUX nahi chala sakta
- Diffusers (Apache-2.0) — custom backend library

Note: open-source tool free hai lekin chalta apnay GPU/computer par hai.
GitHub code deta hai, free GPU nahi.
