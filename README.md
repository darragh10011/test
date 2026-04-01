# StoryKeeper White Label Website

Production-ready B2B marketing site built on **Next.js 14 App Router**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui**.

## What is included

- Multi-page website:
  - `/` Home
  - `/services`
  - `/how-it-works`
  - `/use-cases`
  - `/contact`
- Sticky header + mobile menu + conversion CTAs
- SEO metadata and Open Graph support
- `sitemap.xml` and `robots.txt` via App Router metadata routes
- FAQ JSON-LD schema on the homepage
- Reusable section/component architecture
- Centralized copy and data in `src/data/site-content.ts`
- Local asset download helper script

## Tech stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui components
- lucide-react icons
- next/image

## Getting started

### 1) Install dependencies

```bash
npm install
```

### 2) (Optional) download StoryKeeper assets locally

```bash
node scripts/download-storykeeper-assets.mjs
```

Assets download into:

```txt
public/assets/storykeeper/
```

> If your environment blocks outbound network access, the site still works using remote image URLs configured in `src/data/site-content.ts`.

### 3) Run development server

```bash
npm run dev
```

Open http://localhost:3000.

### 4) Production build

```bash
npm run build
npm run start
```

## Content editing

Update all primary copy, nav items, use cases, feature cards, and image references in:

- `src/data/site-content.ts`

## Project structure

```txt
app/
  page.tsx
  services/page.tsx
  how-it-works/page.tsx
  use-cases/page.tsx
  contact/page.tsx
  sitemap.ts
  robots.ts
src/
  components/
    layout/
    sections/
    shared/
  data/site-content.ts
scripts/
  download-storykeeper-assets.mjs
```
