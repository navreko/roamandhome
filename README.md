# Roam & Home Holidays (React)

Instagram-style landing page in **React + Vite**, based on [Roam and Home Holidays](https://roamandhomeholidays.yourholiday.me/).

## Run locally

```bash
cd RoamHomeHolidays
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`). The dev server proxies `/partner/*` to the live holiday site for flight deals.

## Build & preview

```bash
npm run build
npm run preview
```

## Deploy

- **Vercel:** `vercel.json` rewrites `/partner/:path*` to `roamandhomeholidays.yourholiday.me` and serves the SPA for all other routes.
- **Netlify / similar:** `public/_redirects` includes the same `/partner` proxy plus SPA fallback.

## Site config

Edit `src/data/homeContent.js`:

| Field | Purpose |
|-------|---------|
| `whatsappPhone` / `whatsappUrl` | Quote & contact CTAs |
| `instagramUrl` | Footer Instagram link & review section |
| `salesEmail` | Newsletter mailto |
| `quotePath` | In-app quote route |

## Routes

| Path | Page |
|------|------|
| `/` | Home |
| `/tours/aboutus` | About |
| `/tours/contactus` | Contact |
| `/package/create-custom-trip` | Quote form → WhatsApp |
| `/legal/terms` | Terms of use |
| `/legal/privacy` | Privacy & cookies |

Package and destination cards still open product pages on **yourholiday.me** (same catalogue as the original bio link).

## Instagram review reels

Homepage section **Guest reviews** (`#reviews`) embeds reels from `src/data/instagramReviews.js`:

1. On Instagram, open each review reel → **Share** → **Copy link**.
2. Paste into `reelUrl` in the `instagramReviewReels` array.
3. Set `SITE.instagramUrl` in `homeContent.js` to your profile (e.g. `https://www.instagram.com/yourhandle/`).

Reels use Instagram’s official `embed.js` (works for public posts).