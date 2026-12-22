# SmartSeyali Marketing Website

Standalone static React (Vite + TypeScript + Tailwind CSS) marketing website for **SmartSeyali Tech**, extracted from the monorepo so it can be deployed independently on any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages, Apache/Nginx).

## Stack

- **React 19** + **TypeScript** + **Vite 6**
- **React Router 7** (client-side routing with SPA fallback rules in `public/_redirects` and `public/.htaccess`)
- **Tailwind CSS 3** + **Radix UI** primitives
- **Framer Motion** + **Lenis** smooth scrolling
- **Zero runtime backend/database dependencies** — product modules, FAQs, testimonials, and contact details are stored as typed static data in `src/data/marketingData.ts`.

## Routes

- `/` — Home (3D interactive hero, client portfolio, core services, InstaFlow app showcase, quick project inquiry)
- `/services` — Engineering services & products overview
- `/products` — Filterable products catalog
- `/products/:slug` — Product detail page (WhatsApp, Instagram, etc.)
- `/pricing` — Pricing overview, interactive Meta WhatsApp message cost calculator, and pricing FAQs
- `/about` — Company story, journey, and values
- `/contact` — Direct contact channels & inquiry form (opens a pre-filled WhatsApp brief on submit)
- `/policy` — Privacy Policy
- `/terms` — Terms & Conditions

## Environment Variables (Optional)

Copy `.env.example` to `.env` if you want to customize site URL or analytics IDs:

- `VITE_SITE_URL` (default: `https://smartseyali.com`)
- `VITE_GTM_ID` (default: `GTM-58XDZQF4`)
- `VITE_GA_MEASUREMENT_ID` (optional)

## Development & Build

```bash
npm install
npm run dev       # Local dev server
npm run typecheck # TypeScript check
npm run build     # Production static build in dist/
npm run preview   # Preview dist/ locally
```

## Deployment

Upload the contents of `dist/` to any static hosting provider:

- **Netlify / Cloudflare Pages**: `public/_redirects` is copied into `dist/` automatically.
- **Apache / Shared Hosting**: `public/.htaccess` handles SPA rewrites, compression, and caching headers.
- **Vercel**: Set build command to `npm run build`, output directory to `dist`.
