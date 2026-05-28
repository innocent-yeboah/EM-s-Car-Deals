# EM's CAR DEALS — Takoradi

> Deals in all kinds of cars. Quality pre-owned and brand new vehicles.

A Fortune 500-grade demo dealership website for **EM's CAR DEALS** in Takoradi, Ghana — built with Next.js 14, TypeScript and Tailwind CSS.

Branded with the official EM's logo (red + chrome on deep onyx) and the live phone number **054 510 0563**.

## What's included

- **Hero** — luxury imagery, dual CTAs (View Inventory + WhatsApp), trust stats
- **Inventory grid** — 6 sample vehicles (Toyota, Honda, Mercedes-Benz)
- **Live filters** — Make · Price range · Year · Sort (instant, no reload)
- **WhatsApp integration**
  - Floating chat button (number `0545100563`)
  - Per-car "Inquire on WhatsApp" with pre-filled message
- **Contact form** — `/api/contact` route with validation + success/error states
- **About section** — promises, years in Takoradi, story
- **Footer** — address, phone, email, hours
- **SEO** — full Open Graph metadata, semantic HTML, accessibility built-in

## Quick start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

| Command            | What it does                          |
| ------------------ | ------------------------------------- |
| `npm run dev`      | Start the local dev server            |
| `npm run build`    | Production build                      |
| `npm run start`    | Run the production build              |
| `npm run lint`     | ESLint (Next.js config)               |
| `npm run typecheck`| `tsc --noEmit` strict type check      |

## Configuration

All business details (name, phone, address, hours) live in **one** file:
`lib/site.ts`. Update there and the whole site reflects the change.

Inventory data lives in `lib/cars.ts`. In production, this is swapped for
Supabase + Prisma with an admin dashboard.

## Deploy to Vercel

1. Push to GitHub.
2. Import the repo in [vercel.com/new](https://vercel.com/new).
3. No env vars required for the demo. Deploy.

## Roadmap → full system (21 days)

- Supabase Postgres with Row-Level Security
- Admin dashboard to add/edit/delete vehicles + view leads
- Resend email notifications + WhatsApp Business API notifications
- SEO sitemap + structured data (`Vehicle` schema.org)
- Google Analytics 4 + lead attribution
- 1 year hosting + support included

## Brand tokens

Taken directly from the EM's CAR DEALS logo.

| Token         | Value     | Use                                       |
| ------------- | --------- | ----------------------------------------- |
| `onyx-950`    | `#050507` | Primary background (logo backdrop)        |
| `onyx-800`    | `#101015` | Surface background                        |
| `brand-500`   | `#DC1414` | Primary red — "EM's" wordmark, CTAs       |
| `brand-300`   | `#FF5252` | Hover / accent                            |
| `chrome-200`  | `#D9DCE0` | Silver — "CAR DEALS" wordmark, headlines  |
| `whatsapp`    | `#25D366` | WhatsApp CTAs                             |
| `ink-100`     | `#F5F5F7` | Primary text                              |

Logo treatment helpers (in `globals.css`):

- `.text-brand-shine` — glossy red gradient (matches "EM's")
- `.text-chrome` — brushed silver gradient (matches "CAR DEALS")
- `bg-red-gradient` — primary CTA background
- `bg-chrome-shine` — premium secondary background

Fonts: **Playfair Display** (display) + **Inter** (body) via `next/font`.
