[![Tayyab — Full Stack Developer | React, Next.js & Node.js](./public/images/og.jpg)](https://thisistayyab.dev)

# Tayyab — Full Stack Developer Portfolio

Production source code for [**thisistayyab.dev**](https://thisistayyab.dev) — a statically prerendered **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4** developer portfolio paired with a typed, file-based engineering blog and structured technical SEO.

[![Live Site](https://img.shields.io/badge/Live_Site-thisistayyab.dev-0f172a?style=flat-square&logo=vercel&logoColor=white)](https://thisistayyab.dev)
[![Next.js 16.2](https://img.shields.io/badge/Next.js-16.2-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React 19.2](https://img.shields.io/badge/React-19.2-20232a?style=flat-square&logo=react&logoColor=61dafb)](https://react.dev/)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-0f172a?style=flat-square&logo=tailwindcss&logoColor=38bdf8)](https://tailwindcss.com/)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/)

[Live Portfolio](https://thisistayyab.dev) · [Projects](https://thisistayyab.dev/projects) · [Engineering Blog](https://thisistayyab.dev/blog) · [Services](https://thisistayyab.dev/services) · [Contact](https://thisistayyab.dev/contact) · [RSS Feed](https://thisistayyab.dev/feed.xml)

---

Most developer portfolios are fragile templates bolted to a slow CMS, or showcase mockups that break the moment you click a link. **thisistayyab.dev** takes a leaner approach: every page is statically prerendered on the Next.js 16 App Router, articles live as typed TSX modules verified at build time, and there is no runtime database, no CMS, and no authentication attack surface.

I'm **Tayyab (Tayyab Aslam)** — a Full Stack Developer with **3+ years** of production experience shipping web apps across **React**, **Next.js**, **TypeScript**, **Node.js**, **Express**, **FastAPI**, **PostgreSQL**, and **Supabase**. This site documents **5 live products**, **15+ projects shipped**, and **1,150+ LeetCode problems solved in C++** — and I'm available for freelance, contract, and remote engineering work worldwide.

## Shipped Products & Case Studies

Every flagship product on the site has a dedicated engineering breakdown alongside its live deployment:

| Product | What It Does | Stack | Links |
|---|---|---|---|
| **Tillqorin POS** | Retail commerce OS with invoicing, barcode scanning, 80mm/58mm thermal receipts, transactional stock locking, and sales analytics | `React` · `Vite` · `Express.js` · `Supabase` | [Case Study](https://thisistayyab.dev/projects/tillqorin) · [Live App](https://pos.taylancetech.com) · [Product Page](https://taylancetech.com/products/tillqorin) |
| **AuditBloc** | Automated WCAG 2.1 AA accessibility, GDPR cookie banner, and AI content disclosure scanner | `Next.js 16` · `FastAPI` · `Playwright` · `axe-core` · `Supabase` · `Docker` | [Case Study](https://thisistayyab.dev/projects/auditbloc) · [Live Scanner](https://auditbloc.taylancetech.com) |
| **Taylance CRM** | B2B workspace for client management, sales pipelines, lead tracking, and project delivery with RBAC | `React` · `Node.js` · `Express.js` · `Material UI` | [Case Study](https://thisistayyab.dev/projects/taylance-crm) · [Live App](https://crm.taylancetech.com/) |
| **Relay** | Privacy-first real-time shared notepad and DTLS-encrypted WebRTC P2P file transfer (up to 100 MB) — zero accounts, zero server storage | `React` · `Node.js` · `Express` · `Socket.IO` · `WebRTC` | [Case Study](https://thisistayyab.dev/projects/relay) · [Live App](https://relay.thisistayyab.dev/) · [GitHub](https://github.com/thisistayyab/relay-real-time-communication) |
| **YouTube Video Downloader** | Private, password-locked MP4/MP3 archival tool up to 4K with live progress and zero files kept on the server | `Next.js 16` · `TypeScript` · `yt-dlp` · `FFmpeg` | [Case Study](https://thisistayyab.dev/projects/youtube-downloader) · [GitHub](https://github.com/thisistayyab/youtube-downloader) *(private deployment)* |

In addition to public products, three white-label client systems delivered under NDA (**7Opportunity**, **7Options**, and **7TalentHub**) are summarized on [thisistayyab.dev/projects](https://thisistayyab.dev/projects).

## Engineering Blog & Technical Guides

Articles are authored as typed React modules with compile-time checking, structured FAQ blocks, and local 1200×675 WebP cover art — no external database queries required:

1. [**ADA Title II Web Accessibility: The Deadline Moved to April 2027**](https://thisistayyab.dev/blog/ada-title-ii-web-accessibility-deadline-2027) — *Accessibility, Compliance · 14 min*
2. [**AI Overviews Cut Clicks 58%: What Small Sites Should Publish Instead**](https://thisistayyab.dev/blog/ai-overviews-cut-clicks-what-small-sites-should-publish-instead) — *SEO & Performance, AI Search · 13 min*
3. [**How to Hire a Full Stack Developer for Your Startup in 2026**](https://thisistayyab.dev/blog/how-to-hire-full-stack-developer-startup-2026) — *Full Stack, Hiring · 18 min*
4. [**Case Study: Building Tillqorin POS — a Web Commerce OS for Retail**](https://thisistayyab.dev/blog/how-i-built-tillqorin-pos-commerce-os) — *Case Study, Full Stack · 13 min*
5. [**Automated Web Accessibility Testing with axe-core and Playwright**](https://thisistayyab.dev/blog/automated-accessibility-testing-axe-core-playwright) — *Accessibility, SEO & Performance · 13 min*
6. [**WebRTC Peer-to-Peer File Transfer: How to Build It (Relay Case Study)**](https://thisistayyab.dev/blog/webrtc-peer-to-peer-file-transfer-tutorial) — *Real-Time & WebRTC, Case Study · 14 min*
7. [**Core Web Vitals & Technical SEO for Next.js: The Complete Guide**](https://thisistayyab.dev/blog/core-web-vitals-optimization-nextjs-guide) — *SEO & Performance, Next.js · 25 min*

Subscribe via RSS at [**thisistayyab.dev/feed.xml**](https://thisistayyab.dev/feed.xml).

## Architecture & Technical SEO Highlights

- **Static-First, Zero-DB Architecture**: Portfolio and blog routes prerender cleanly with `force-static`; no database latency, no CMS maintenance, and no login endpoints to defend.
- **Build-Validated File-Based Blog**: Typed article bodies live in `lib/blog/content/<slug>.tsx`, metadata and structured FAQs live in [`lib/blog/posts.ts`](./lib/blog/posts.ts), and [`lib/blog/content/index.ts`](./lib/blog/content/index.ts) fails the build immediately if any post is missing its body component.
- **Structured Data & Search / AI Discoverability**: Centralized metadata generation in [`lib/site-metadata.ts`](./lib/site-metadata.ts), linked Schema.org JSON-LD (`Person`, `WebSite`, `WebPage`, `ProfilePage`, `CollectionPage`, `SoftwareApplication`, `BlogPosting`, `FAQPage`, `BreadcrumbList`, `ItemList`), image-annotated [`app/sitemap.ts`](./app/sitemap.ts), search & AI-crawler rules in [`app/robots.ts`](./app/robots.ts), machine-readable site index in [`public/llms.txt`](./public/llms.txt), and XML RSS feed in [`app/feed.xml/route.ts`](./app/feed.xml/route.ts).
- **Canonical Host & Redirect Hygiene**: [`proxy.ts`](./proxy.ts) enforces `https://thisistayyab.dev` with `308` redirects from `www.` and production `*.vercel.app` hosts; [`next.config.ts`](./next.config.ts) preserves link equity across legacy URLs and retired blog slugs.
- **Core Web Vitals & Media Pipeline**: Self-hosted local variable fonts (`Outfit` and `Bricolage Grotesque` via `next/font/local`), SSR-visible Framer Motion reveal wrappers (`opacity: 1`), AVIF + WebP `<OptimizedPicture />` delivery, and social/crawler-safe JPG/WebP Open Graph URLs via [`lib/image.ts`](./lib/image.ts).
- **Hardened Security & Cache Headers**: Strict `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and 1-year `immutable` caching for images and fonts configured in [`vercel.json`](./vercel.json).

## Tech Stack

| Layer | Technologies |
|---|---|
| **Framework & Language** | Next.js 16.2 (App Router), React 19.2, TypeScript 5 |
| **Styling & UI** | Tailwind CSS v4, Radix UI, shadcn, class-variance-authority, `tw-animate-css` |
| **Motion & Icons** | Framer Motion 12, Lucide React, React Icons |
| **Typography** | Self-hosted variable WOFF2 fonts (`Outfit`, `Bricolage Grotesque`) via `next/font/local` |
| **Forms & Telemetry** | EmailJS (`@emailjs/browser`), Vercel Analytics, Vercel Speed Insights, Google Analytics 4 (`@next/third-parties/google`) |
| **Tooling & Hosting** | ESLint 9 (`eslint-config-next`), Node `>=20`, Vercel |

## Project Structure

```text
.
├── app/
│   ├── (site)/
│   │   ├── (portfolio)/        # Home, About, Projects (+5 case studies), Experience, Testimonials, Services, Contact, Privacy, Terms
│   │   └── blog/               # Blog index and dynamic [slug] article pages
│   ├── feed.xml/route.ts       # RSS 2.0 feed route
│   ├── fonts/                  # Local Outfit & Bricolage Grotesque variable WOFF2 files
│   ├── webmaster/google-file/  # Optional Google HTML verification file route
│   ├── globals.css
│   ├── layout.tsx              # Root metadata, fonts, background, analytics
│   ├── not-found.tsx
│   ├── robots.ts               # Search & AI crawler directives
│   └── sitemap.ts              # Dynamic XML sitemap with page & post images
├── components/
│   ├── blog/                   # Blog cards, client filter, share buttons, home preview
│   ├── motion/                 # SSR-safe Framer Motion reveal & parallax primitives
│   ├── site/                   # Navigation, footer, project showcase, services, testimonials, JSON-LD
│   └── ui/                     # Base UI primitives
├── lib/
│   ├── blog/                   # File-based blog config, queries, JSON-LD, metadata, posts.ts, content/
│   ├── data/                   # Case study & tech stack definitions
│   ├── image.ts                # AVIF/WebP helpers & crawler-safe share image resolution
│   ├── person-json-ld.ts       # Canonical Person Schema.org builder
│   ├── site-metadata.ts        # Shared page metadata builder (canonical, OG, Twitter)
│   └── site.ts                 # Site constants, navigation, and homepage metadata
├── public/
│   ├── assets-archive/         # Alternate/archived assets (noindex)
│   ├── images/                 # AVIF + WebP portfolio assets, blog covers, project shots, tech icons
│   ├── BingSiteAuth.xml
│   ├── llms.txt                # Structured Markdown overview for AI agents & LLMs
│   └── site.webmanifest
├── docs/
│   └── WEBMASTER.md            # Search Console & Bing Webmaster verification guide
├── next.config.ts              # Image formats, webmaster rewrites, permanent redirects
├── proxy.ts                    # Canonical domain enforcement & legacy query cleanup
├── vercel.env.example          # Environment variable template
└── vercel.json                 # Security headers & cache-control policies
```

## Local Development & Scripts

```bash
git clone https://github.com/thisistayyab/Portfolio.git
cd Portfolio
npm install
cp vercel.env.example .env.local
# Fill in NEXT_PUBLIC_EMAILJS_* and optional analytics/verification values in .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (blog at `/blog`).

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Validate types/blog entries and create a production build |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint across the workspace |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |

## Publishing, Images & Vercel Deployment

### Publishing or retiring blog posts

1. Add the article body component in `lib/blog/content/<slug>.tsx`.
2. Register the component in [`lib/blog/content/index.ts`](./lib/blog/content/index.ts).
3. Add its metadata, tags, SEO fields, and optional FAQ entries in [`lib/blog/posts.ts`](./lib/blog/posts.ts).
4. Commit and deploy — build-time validation fails if any entry in `BLOG_POSTS` lacks a matching body component.
5. To retire a post, remove it from both files and add a permanent redirect in [`next.config.ts`](./next.config.ts) so the old URL keeps its ranking equity instead of soft-404ing.

### Images & crawler-safe share URLs

- Portfolio photos and project shots are served as **AVIF + WebP** pairs under `public/images/` for fast loads and SEO.
- The hero / Open Graph portrait (`public/images/about.avif` + `about.webp`) is a stylized cutout — do not overwrite it casually.
- `imageSeoUrl` in [`lib/image.ts`](./lib/image.ts) never emits AVIF URLs for social or crawler metadata, because X/Twitter, LinkedIn, Slack, iMessage, and Mastodon crawlers do not reliably parse AVIF share previews. It maps to `.jpg` for the assets in `JPG_SIBLINGS` (`og`, `projects/auditbloc`, `projects/relay`, `projects/tillqorin`, `projects/youtube-downloader`) and `.webp` for everything else. When adding a project image, ship a `.jpg` sibling at the same dimensions (`ffmpeg -i x.webp -frames:v 1 -q:v 3 x.jpg`) before adding it to `JPG_SIBLINGS`.
- Alternate/unused files live under `public/assets-archive/` (`noindex` listing; direct asset URLs remain reachable).

### Deploying on Vercel

1. Push this repo to GitHub and [import the project on Vercel](https://vercel.com/new).
2. **Framework preset:** Next.js (auto-detected; [`vercel.json`](./vercel.json) is included).
3. **Environment variables:** copy every required key from [`vercel.env.example`](./vercel.env.example) into **Project → Settings → Environment Variables**.
4. **Domain:** attach `thisistayyab.dev` under **Project → Settings → Domains**.
5. **Search indexing:** add verification env vars from [`docs/WEBMASTER.md`](./docs/WEBMASTER.md) and submit `https://thisistayyab.dev/sitemap.xml` in [Google Search Console](https://search.google.com/search-console) and Bing Webmaster Tools.
6. **Analytics:** enable Vercel Analytics and Speed Insights in the Vercel dashboard (wired in [`app/layout.tsx`](./app/layout.tsx) with no env vars required), and optionally set `NEXT_PUBLIC_GA_MEASUREMENT_ID` for Google Analytics 4.

| File | Purpose |
|---|---|
| [`vercel.json`](./vercel.json) | Security headers & cache policies (`sitemap.xml`, `feed.xml`, `robots.txt`, `llms.txt`, images, fonts) |
| [`.node-version`](./.node-version) | Pins Node 20 for builds |
| [`vercel.env.example`](./vercel.env.example) | Environment variable template for Vercel |

## Work With Me

Looking for a full stack developer to take a SaaS MVP, custom React/Next.js application, Node.js/PostgreSQL API, accessibility compliance workflow, or technical SEO overhaul from scope to production?

- **Start a project:** [thisistayyab.dev/contact](https://thisistayyab.dev/contact)
- **Email:** [thisistayyab@outlook.com](mailto:thisistayyab@outlook.com)
- **LinkedIn:** [linkedin.com/in/thisistayyab](https://www.linkedin.com/in/thisistayyab/)
- **GitHub:** [github.com/thisistayyab](https://github.com/thisistayyab)
- **LeetCode:** [leetcode.com/u/thisistayyab](https://leetcode.com/u/thisistayyab/)

## Usage & Attribution

This repository is public for inspection and architectural reference. Personal branding, copy, photography, CV, and published articles belong to **Tayyab** (see [Terms of Service](https://thisistayyab.dev/terms)) and may not be copied or redeployed as your own portfolio without permission.
