# The Bay Restaurant

Premium luxury restaurant website for The Bay Restaurant, Jeddah.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide Icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to `/en`.

## Image Conversion (one-time setup)

```bash
npm run images:convert
```

Converts JPG/PNG assets to optimized WebP. Run manually before first commit — not part of build pipeline.

## Routes

- `/en` — English
- `/ar` — Arabic (RTL)

## Deploy

Ready for [Vercel](https://vercel.com) deployment.

```bash
npm run build
```

## Optional: Bundle Analysis

```bash
ANALYZE=true npm run dev
```
