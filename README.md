# Crossfire Mortgage Group LLC — Astro + Cloudflare Workers

Official website recreation for **Crossfire Mortgage Group LLC** (Company NMLS #2898583), a locally owned mortgage brokerage serving homebuyers and homeowners throughout Florida.

- **Broker | Owner:** Meaghan Teckenbrock (NMLS #2269852)
- **Phone:** 352-210-1774
- **Email:** Meaghan@crossfiremortgage.com
- **Online Application:** [LendingPad Portal](https://prod.lendingpad.com/crossfire-mortgage-group-llc/da824d1c-f398-41d5-8955-d9e746f05662/pos)

## Tech Stack

- **Framework:** [Astro](https://astro.build)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with self-hosted `Libre Baskerville` & `Almarai` typography
- **Runtime & Hosting:** [Cloudflare Workers](https://developers.cloudflare.com/workers/) via `@astrojs/cloudflare`
- **Features:**
  - Full Crossfire Mortgage Group LLC branding, messaging, and NMLS/Equal Housing Opportunity disclosures
  - Interactive Florida Mortgage Payment Calculator
  - Filterable directory of all 12 Crossfire Mortgage loan programs
  - Serverless Contact Form API (`POST /api/contact`) with Cloudflare Workers Logs & Traces observability
  - Legacy Squarespace route redirects (`/about` → `/`, `/new-page` → `/disclaimers`, `/home` → `/`)

## Commands

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start local Astro dev server |
| `npm run check` | Run Astro & TypeScript diagnostics |
| `npm run build` | Build production bundle for Cloudflare Workers |
| `npm run preview` | Preview built Cloudflare Worker locally |
| `npm run cf-typegen` | Generate Cloudflare Worker types (`worker-configuration.d.ts`) |
| `npm run deploy` | Build and deploy to Cloudflare Workers via Wrangler |
