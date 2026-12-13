# Free AI Image Generation Tool — Research & Build Plan
Date prepared: 2026-12-13
Owner: Saif
Status: Research complete, ready to build MVP on Saif's go-ahead

## 1. Honest verdict (sab se important baat)
"Unlimited free for everyone, forever" kisi bhi real image model par mumkin nahi — har image GPU compute khaati hai.
Lekin ek genuinely free tool banana bilkul mumkin hai agar hum:
- Free daily quota ko smart tareeqay se design karein (per-user daily credits, queue, size limits)
- Sab se sasta/fast model default rakhein (FLUX.1 schnell)
- Hosting + backend bhi free tier par rakhein (Cloudflare)
- Baad mein paid "Pro" tier / ads se cost cover karein, taake free tier zinda rahe

## 2. Provider research (checked 2026-12-13)

### A. Cloudflare Workers AI — RECOMMENDED primary (free)
- Har account ko 10,000 Neurons/day free, 00:00 UTC reset, card nahi chahiye.
- FLUX.1 schnell 1024x1024, 4 steps ≈ 57.6 neurons/image → takreeban 170 images/day free.
- 512x512 par takreeban 230 images/day.
- Free plan par quota khatam ho to requests ruk jati hain — surprise bill nahi aata.
- Quota se aagay jana ho to Workers Paid par $0.011 / 1,000 neurons (≈ $0.0006 per schnell image).
- Models available: FLUX.1 schnell, FLUX.2 dev/klein, Leonardo Phoenix/Lucid (mehengay neurons mein).
- Source: https://blog.exbrush.com/blog/free-image-generation-api
- Source: https://byoklist.com/guides/free-ai-image-api

### B. Pollinations — sirf demo/backup, main engine nahi
- Purana keyless endpoint (image.pollinations.ai/prompt/...) ab bhi kabhi chal jata hai, lekin docs se hat chuka hai, legacy/deprecate honay wala hai.
- Free anonymous tier: 1 image model, 768x768 area cap, chota logo, per-IP 1 request at a time, kam az kam 45 seconds gap, koi uptime guarantee nahi.
- Naya API (gen.pollinations.ai) API key + prepaid pollen maangta hai.
- Is par poora product build karna risky hai — kabhi bhi band ho sakta hai.
- Source: https://aifrontierpost.com/articles/pollinations-free-ai-api-no-key-tutorial/
- Source: https://byoklist.com/guides/free-ai-image-api

### C. Hugging Face Inference Providers — ab free nahi
- Free account ko monthly inference credits nahi miltay; credits khareednay partay hain.
- PRO $9/month mein $2 credits miltay hain.
- Purani tutorials wali "free HF API" wali baat outdated hai.
- Source: https://aionx.co/ai-comparisons/huggingface-inference-api/

### D. Paid backup / scale-up (jab traffic barhay)
- fal.ai FLUX.1 schnell: $0.003 per megapixel.
- Replicate FLUX.1 schnell: $3 per 1,000 images ($0.003/image).
- Matlab 10,000 images ≈ $30. Ye Pro tier ki pricing set karnay ke liye perfect benchmark hai.
- Source: https://dev.to/viswaretas_kotra/falai-vs-replicate-which-is-better-for-running-image-and-video-models-kpj

### E. Model license
- FLUX.1 schnell Apache 2.0 hai — personal, scientific aur commercial use allowed.
- FLUX.1 dev non-commercial hai — revenue walay product mein use nahi karna.
- Source: https://huggingface.co/black-forest-labs/FLUX.1-schnell/blob/main/README.md

## 3. Competitor free tiers (user expectations set karnay ke liye)
- Bing Image Creator: 15 fast creations/day, phir slow, 200 prompts/24h tak.
- Leonardo AI: 150 tokens/day (≈18 images default model par), free images public.
- Ideogram: text-in-image mein best, lekin free credits weekly aur naye accounts par restrictions.
- Seekh: Barray players bhi daily cap rakhtay hain. Hamara free cap (maslan 10-20 images/user/day, no watermark, private) bilkul competitive hoga.
- Source: https://nsmgraphic.com/best-free-ai-image-generators/
- Source: https://www.saastrials.com/guides/free-ai-image-generators

## 4. Recommended architecture (100% free start)
- Frontend: Next.js / React (ya halka Vite + React) — premium dark UI, mobile-first
- Hosting: Cloudflare Pages/Workers — static requests free/unlimited, Functions/Workers free plan 100,000 requests/day
  - Source: https://dev.to/david_viejo_4d48fdfa7cfff/cloudflare-pages-free-tier-limits-pricing-2026-1f8f
- Backend API: Cloudflare Worker (API key server-side chhupi hui, kabhi browser mein nahi)
- Image engine: Cloudflare Workers AI — FLUX.1 schnell (default), baad mein FLUX.2 klein quality mode
- Storage: Cloudflare R2 (generated images) ya pehle version mein sirf download + browser history (localStorage/IndexedDB)
- Database (phase 2): Cloudflare D1 (users, credits, history) — free tier
- Auth (phase 2): Google login / email magic link
- Rate limiting: per-IP + per-user daily credits, Turnstile captcha, queue jab quota qareeb ho
- Safety: prompt blocklist + provider safety filter, report button, terms/privacy pages

## 5. MVP features (Version 1)
1. Prompt box + "Surprise me" random prompt + prompt enhance button
2. Style presets: Photorealistic, Anime, Digital Art, Logo, Poster, 3D, Cinematic, Watercolor
3. Aspect ratios: Square 1:1, Portrait 3:4 / 9:16, Landscape 16:9
4. 1-4 images per generation (credits ke hisaab se)
5. Negative prompt (advanced toggle)
6. Seed control (same image dobara bananay ke liye)
7. Gallery history, download PNG/JPG, copy prompt, share link
8. Daily free credits counter (clear, honest — "aaj ke X credits baaqi")
9. SEO pages: "Free AI Image Generator", style-wise landing pages (anime generator, logo generator waghairah)
10. Urdu/English UI toggle — ye hamari khaas pehchan ho sakti hai (Pakistan/India audience)

## 6. Credit design (free tier zinda rakhnay ke liye)
- Guest (bina login): 5 images/day per IP
- Free account: 20 images/day
- 1024px = 1 credit, bara size / quality model = zyada credits
- Cloudflare free quota ≈170 images/day total hai, is liye shuru mein total daily cap + queue zaroori hai.
  Traffic barhnay par: Workers Paid ($5/month se start) + fal/Replicate backup ($0.003/image).

## 7. Monetization (phase 2-3)
- Pro plan: zyada credits, bara size, private gallery, fast queue, quality models
- Ads (free users par, halki si) — AdSense approval ke baad
- API access developers ke liye (paid)
- Affiliate / sponsored style packs

## 8. Risks aur unka hal
- Free quota khatam → queue + "kal dobara" message + paid backup provider auto-switch
- Abuse/bots → Turnstile, IP limits, account credits
- NSFW/illegal prompts → blocklist + safety filter + terms
- Provider band/limit change → provider abstraction layer (ek jagah se engine badal saktay hain: Cloudflare ↔ fal ↔ Replicate ↔ Pollinations)
- Copyright complaints → DMCA/contact page, report system

## 9. Build roadmap
- Phase 1 (MVP): UI + Cloudflare Worker API + FLUX schnell + credits + download/history
- Phase 2: Accounts, D1 database, saved gallery, share links, SEO pages
- Phase 3: Pro payments, quality models (FLUX.2), image-to-image / edit, upscale, background remove
- Phase 4: Public API, mobile app wrapper, Urdu marketing / viral tools (DP maker, thumbnail maker)

## 10. Saif se confirm karnay wali cheezen (build se pehle)
1. Tool ka naam? (suggestions: Pixora AI, TasveerAI, PromptPix, Imagina, Renderly)
2. Sirf apnay use ke liye hai ya public website bana kar users/earning bhi chahiye?
3. Cloudflare account hai ya naya banana hai? (free hai, card nahi chahiye)
4. Pehle version mein login rakhein ya bina login ke guest mode se start karein?

## 11. Update 2026-12-13 — Personal aggregator direction (Saif confirmed)
- Tool sirf Saif ke personal use ke liye hai, public/monetized website nahi.
- Background mein saaray legitimate free image-generation providers ek jagah aggregate karnay hain: ek hi top-class heavy UI, andar multi-provider router.
- Aggregation ka sahi tareeqa: har provider ki official API / Saif ke apnay free account ki key (BYOK), auto-fallback chain, quota/health tracking, queue aur rate-limit respect.
- Doosri websites ko scrape karke ya unki free limits bypass karke (multi-account/IP rotation) use nahi karna — wo band bhi ho jata hai aur terms ke khilaf bhi hai.
- Provider chain plan: Cloudflare Workers AI (primary free) -> Pollinations (legacy backup) -> Hugging Face / fal / Replicate (Saif ki key/credits ho to) -> future providers plug-in style mein.

## 12. Open-source GitHub tools (Saif approved using them, 2026-12-13)
- ComfyUI (GPL-3.0): sab se powerful, node workflows, FLUX + har naya model, 1,500+ custom nodes. Self-host adapter: local server http://127.0.0.1:8188.
- InvokeAI (Apache-2.0): polished canvas, inpainting/outpainting, commercial-friendly license.
- Fooocus (GPL-3.0): sab se asaan, SDXL, 4GB VRAM se chal sakta hai, lekin ab sirf bug fixes.
- AUTOMATIC1111 (AGPL-3.0): sab se bara extension ecosystem lekin legacy, Feb 2025 se release nahi, FLUX nahi chala sakta.
- Diffusers (Apache-2.0): library jis par custom backend ban sakta hai.
- Sach: open-source tool free hai lekin chalana Saif ke apnay GPU/computer par paray ga. GitHub code deta hai, free GPU nahi deta.
- GitHub account public open-source use karnay ke liye zaroori nahi. Connect karna is liye faidamand hai: apna private repo (code backup/version), issues, aur aagay deployment. Saif ne connect karwanay ki offer ki hai; connect link bhej diya gaya hai, connection abhi pending hai.
- Update: Saif ne GitHub OAuth authorize kar diya hai (2026-12-13). Abhi repository selection/installation pending hai; access verify kiye baghair koi repo access claim nahi karna.
- GitHub connected and verified 2026-12-13: account asaifullah631-bot (Saif Abbasi), 6 public repos visible. New private repo for the tool not yet created; pending Saif approval for name free-ai-image-generator.
- Tasveer Studio artifact build completed and verified 2026-12-13 (Pollinations live generation x2). Private repo creation via GitHub MCP failed 403 "Resource not accessible by integration" — Saif needs to create free-ai-image-generator (private) himself on GitHub and add it to the Muse app's selected repositories; then code/research can be pushed.
