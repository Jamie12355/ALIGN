# High-Trust Relationship Infrastructure — Singapore Pilot

A single-page marketing landing page built with Next.js 14, TypeScript, and Tailwind CSS.

## Quick Start

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing Content

All copy is in a single file: `src/content/site.ts`

Update these fields before going live:

| Field          | What to change                        |
| -------------- | ------------------------------------- |
| `applyUrl`     | Your Google Form / Typeform link      |
| `telegramUrl`  | Your Telegram channel invite link     |
| `contactEmail` | Your contact email                    |
| `url`          | Your production domain (for SEO/OG)   |

## Project Structure

```
fe/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout + SEO metadata
│   │   ├── page.tsx         # Landing page (assembles sections)
│   │   └── globals.css      # Tailwind imports + base styles
│   ├── components/
│   │   ├── Hero.tsx         # Hero section with CTAs
│   │   ├── Problem.tsx      # Why existing approaches fail
│   │   ├── HowItWorks.tsx   # 5-step timeline
│   │   ├── Audience.tsx     # Who it's for / not for
│   │   ├── PilotDetails.tsx # Pilot size, duration, etc.
│   │   ├── FAQ.tsx          # Accordion FAQ (8 questions)
│   │   └── Footer.tsx       # Disclaimer + CTAs + copyright
│   └── content/
│       └── site.ts          # ← ALL editable copy lives here
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.mjs
```

## Deploy to Vercel

### Option A: Vercel CLI

```bash
npm i -g vercel
vercel
```

### Option B: Git Integration

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import the repo.
4. Framework preset: **Next.js** (auto-detected).
5. Root directory: set to `fe/` if this is inside a monorepo.
6. Click **Deploy**.

## Tech Stack

- **Next.js 14** (App Router, static export)
- **TypeScript**
- **Tailwind CSS 3**
- No backend, no database, no user accounts
