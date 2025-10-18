# ClimeChain.io — Next.js App Router + Tailwind

A production-ready landing page for **ClimeChain.io** built with Next.js 14 (App Router), Tailwind CSS, Framer Motion, and Lucide icons.

## Quick start

```bash
# 1) Install deps
npm i

# 2) Run dev
npm run dev

# 3) Build & start (optional)
npm run build && npm start
```

Open http://localhost:3000

## Deploy to Render

1. Push this folder to a new GitHub repo (e.g., `climechain-io`).
2. In Render → **New +** → **Static Site** (or **Web Service**), connect the repo.
   - For Static Site (recommended): Build command `next build && next export` and Publish directory `out`
     - Also set `NEXT_TELEMETRY_DISABLED=1`
   - For Web Service (SSR): Build `npm run build`, Start `npm start`
3. In Render **Custom Domains**, add `climechain.io` and follow the DNS steps.
4. (Optional) Later add `app.climechain.io` for the dApp.

## Customize

- Replace links to `app.climechain.io`, `climeproof.ai`, and `/deck.pdf`.
- Wire the subscribe form to your ESP (via API route or external tool).
- Tailwind config is in `tailwind.config.js`; global styles in `app/globals.css`.
