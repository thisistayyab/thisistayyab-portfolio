import Image from "next/image"
import Link from "next/link"

export function CoreWebVitalsOptimizationNextjsGuideBody() {
  return (
    <>
      <p>
        A Next.js site can score 99 in a local Lighthouse audit and still fail Google Search
        Console&apos;s{" "}
        <a href="https://web.dev/articles/vitals" target="_blank" rel="noopener noreferrer">
          Core Web Vitals
        </a>{" "}
        assessment in the field, or struggle to index cleanly because a canonical, sitemap, or
        redirect mistake split crawl signals. Performance and technical SEO are governed by the
        same rendering, asset-loading, and HTTP response choices in the Next.js App Router.
      </p>
      <p>
        This guide walks through the concrete <strong>LCP, INP, and CLS optimizations</strong> and{" "}
        <strong>production technical SEO checks</strong> used on{" "}
        <Link href="/">thisistayyab.dev</Link> and client Next.js builds.
      </p>

      <h2 id="lab-vs-field-data">
        Part 1: Lab Scores vs. Field Data (CrUX and the 75th Percentile)
      </h2>
      <p>
        Google evaluates search performance using real-user{" "}
        <a href="https://developer.chrome.com/docs/crux" target="_blank" rel="noopener noreferrer">
          Chrome User Experience Report (CrUX)
        </a>{" "}
        telemetry at the <strong>75th percentile (p75)</strong> of page loads over a rolling 28-day
        window:
      </p>
      <ul>
        <li>
          <strong>
            <a
              href="https://web.dev/articles/optimize-lcp"
              target="_blank"
              rel="noopener noreferrer"
            >
              Largest Contentful Paint (LCP)
            </a>
            :
          </strong>{" "}
          <strong>&le; 2.5 seconds</strong> at p75 (how fast the hero image or main headline paints).
        </li>
        <li>
          <strong>
            <a
              href="https://web.dev/articles/optimize-inp"
              target="_blank"
              rel="noopener noreferrer"
            >
              Interaction to Next Paint (INP)
            </a>
            :
          </strong>{" "}
          <strong>&le; 200 milliseconds</strong> at p75 (worst-case interaction latency across the
          full session lifecycle).
        </li>
        <li>
          <strong>
            <a
              href="https://web.dev/articles/optimize-cls"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cumulative Layout Shift (CLS)
            </a>
            :
          </strong>{" "}
          <strong>&le; 0.1</strong> at p75 (unexpected visual movement after initial paint).
        </li>
      </ul>

      <p>
        Because Google evaluates the 75th percentile across a 28-day window, if 70% of sessions run
        on desktop fiber (LCP 1.1s) while 30% run on mid-tier mobile connections (LCP 3.4s), the
        URL group fails assessment. Every optimization below targets that slower p75 mobile tail.
      </p>

      <h2 id="fixing-lcp-in-nextjs">
        Part 2: Fixing LCP in Next.js App Router (Images, Fonts &amp; TTFB)
      </h2>
      <p>
        An LCP budget of 2,500ms breaks into four sub-phases: Time to First Byte (TTFB), Resource
        Load Delay, Resource Load Duration, and Element Render Delay. Most LCP regressions in App
        Router happen when one of three mistakes sneaks into a layout or hero section:
      </p>
      <ul>
        <li>
          <strong>Delayed hero discovery:</strong> Omitting <code>priority</code> on the primary
          hero{" "}
          <a
            href="https://nextjs.org/docs/app/getting-started/images"
            target="_blank"
            rel="noopener noreferrer"
          >
            <code>next/image</code>
          </a>{" "}
          or omitting accurate <code>sizes</code> with <code>fill</code> causes mobile browsers to
          fetch desktop-sized bundles late in layout.
        </li>
        <li>
          <strong>Accidental dynamic opt-in inflating TTFB:</strong> Calling <code>cookies()</code>{" "}
          or <code>headers()</code> in a root layout or marketing Server Component forces cold
          per-request rendering instead of serving CDN-cached HTML in ~30ms.
        </li>
        <li>
          <strong>Motion wrappers hiding hero paint:</strong> Initializing a hero{" "}
          <code>&lt;h1&gt;</code> or featured visual at <code>opacity: 0</code> until client
          hydration finishes blocks Chrome&apos;s LCP candidate timestamp until JavaScript downloads,
          parses, and animates.
        </li>
      </ul>
      <p>
        Pair self-hosted variable fonts via <code>next/font/local</code> with{" "}
        <code>display: &quot;swap&quot;</code> and explicit <code>priority</code> +{" "}
        <code>fetchPriority=&quot;high&quot;</code> on above-the-fold media:
      </p>
      <pre>
        <code>{`import localFont from "next/font/local"
import Image from "next/image"

export const outfit = localFont({
  src: "./fonts/outfit-latin.woff2",
  variable: "--font-outfit",
  weight: "100 900",
  display: "swap",
})

export function HeroBanner() {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
      <Image
        src="/images/projects/tillqorin.webp"
        alt="Tillqorin POS retail register and inventory workspace"
        width={1280}
        height={800}
        priority
        fetchPriority="high"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 720px"
        className="h-full w-full object-cover"
      />
    </div>
  )
}`}</code>
      </pre>
      <figure className="my-8 overflow-hidden rounded-xl border border-white/10 bg-[#050818]">
        <Image
          src="/images/projects/tillqorin.webp"
          alt="Tillqorin POS interface framed with explicit width and height for zero CLS"
          width={1280}
          height={800}
          className="!my-0 h-auto w-full object-cover"
        />
        <figcaption className="border-t border-white/10 px-4 py-2.5 text-xs text-slate-400">
          Explicit dimensions and aspect-ratio containers lock layout geometry before image bytes
          finish downloading, holding CLS near zero.
        </figcaption>
      </figure>

      <h2 id="fixing-inp-in-nextjs">
        Part 3: Keeping INP Under 200ms with Server Components and <code>useTransition</code>
      </h2>
      <p>
        Every module marked <code>&quot;use client&quot;</code> adds JavaScript parse, bundle, and
        hydration overhead on mobile CPUs, and synchronous analytics or third-party scripts loaded too
        aggressively can block clicks on hydration. Keep page shells as Server Components, push client
        boundaries down to interactive leaves, defer non-critical third-party scripts using{" "}
        <code>afterInteractive</code> or <code>lazyOnload</code> strategies via <code>next/script</code>,
        and wrap non-urgent filtering or tab transitions in React 19&apos;s{" "}
        <code>useTransition</code> so typing and button clicks paint on the very next frame:
      </p>
      <pre>
        <code>{`"use client"

import { useState, useTransition } from "react"

export function FilterableList({ items }: { items: { id: string; title: string }[] }) {
  const [query, setQuery] = useState("")
  const [filtered, setFiltered] = useState(items)
  const [, startTransition] = useTransition()

  function handleChange(nextQuery: string) {
    setQuery(nextQuery) // Immediate input echo
    startTransition(() => {
      const normalized = nextQuery.trim().toLowerCase()
      setFiltered(items.filter((item) => item.title.toLowerCase().includes(normalized)))
    })
  }

  return (
    <input
      type="search"
      value={query}
      onChange={(e) => handleChange(e.target.value)}
      aria-label="Filter items"
      data-count={filtered.length}
    />
  )
}`}</code>
      </pre>

      <h2 id="fixing-cls-in-nextjs">
        Part 4: Locking CLS Near Zero
      </h2>
      <ul>
        <li>
          <strong>Explicit dimensions everywhere:</strong> Set <code>width</code>,{" "}
          <code>height</code>, or fixed <code>aspect-[16/9]</code> containers on every image and
          card preview.
        </li>
        <li>
          <strong>Reserve space for consent banners and async slots:</strong> Never inject dynamic
          banners into normal document flow above existing copy after hydration; overlay fixed
          prompts cleanly instead.
        </li>
        <li>
          <strong>Composite-only motion:</strong> Animate <code>transform</code> and{" "}
          <code>opacity</code> rather than mutating layout-triggering properties like{" "}
          <code>height</code> or <code>margin</code> on scroll.
        </li>
      </ul>

      <h2 id="technical-seo-checklist-for-nextjs">
        Part 5: Production Technical SEO Checklist for Next.js
      </h2>
      <p>
        Aligning canonical tags, trailing slashes, sitemaps, and Schema.org graphs ensures Google
        crawls and consolidates authority onto the right URLs. Notice how{" "}
        <a
          href="https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap"
          target="_blank"
          rel="noopener noreferrer"
        >
          Next.js&apos;s <code>app/sitemap.ts</code> API
        </a>{" "}
        and{" "}
        <a
          href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google&apos;s sitemap guidelines
        </a>{" "}
        work together:
      </p>
      <pre>
        <code>{`// app/sitemap.ts: match canonical host & omit build-time fake lastmod stamps
import type { MetadataRoute } from "next"
import { getPublishedPosts } from "@/lib/blog/queries"
import { SITE_URL } from "@/lib/site"

const STATIC_UPDATED = "2026-12-21"

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: STATIC_UPDATED, priority: 1 },
    { url: \`\${SITE_URL}/projects\`, lastModified: STATIC_UPDATED, priority: 0.9 },
    { url: \`\${SITE_URL}/services\`, lastModified: STATIC_UPDATED, priority: 0.9 },
  ]

  const blogPages: MetadataRoute.Sitemap = getPublishedPosts().map((post) => ({
    url: \`\${SITE_URL}/blog/\${post.slug}\`,
    lastModified: post.updatedAt.slice(0, 10),
    priority: 0.7,
  }))

  return [...staticPages, ...blogPages]
}`}</code>
      </pre>
      <ol>
        <li>
          <strong>Match canonicals and sitemap URLs byte-for-byte:</strong> With{" "}
          <code>trailingSlash: false</code> in <code>next.config.ts</code>, ensure the root URL in{" "}
          <code>app/sitemap.ts</code> matches <code>alternates.canonical</code> (
          <code>https://thisistayyab.dev</code> without trailing slash mismatch), and use{" "}
          <code>.webp</code> or <code>.jpg</code> URLs (never <code>.avif</code>) in social Open
          Graph and sitemap <code>&lt;image:loc&gt;</code> tags.
        </li>
        <li>
          <strong>Enforce single-hop 301 redirects for retired paths:</strong> When pruning or
          consolidating older articles (see our{" "}
          <Link href="/blog/ai-overviews-cut-clicks-what-small-sites-should-publish-instead">
            AI Overviews &amp; content consolidation guide
          </Link>
          ), configure <code>permanent: true</code> redirects directly in{" "}
          <code>next.config.ts</code>.
        </li>
        <li>
          <strong>Use honest timestamps and connect Schema.org <code>@id</code> entities:</strong>{" "}
          Keep <code>app/robots.ts</code> open to search and ad crawlers, and connect your{" "}
          <code>Person</code> <code>@id</code> cleanly across <code>BlogPosting</code>,{" "}
          <code>SoftwareApplication</code> (like <Link href="/projects/tillqorin">Tillqorin</Link>{" "}
          and <Link href="/projects/auditbloc">AuditBloc</Link>), and <code>BreadcrumbList</code>{" "}
          blocks:
        </li>
      </ol>
      <pre>
        <code>{`// Connected Schema.org entity graph pattern (used across thisistayyab.dev)
export function buildArticleGraph(url: string, headline: string, dateModified: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": url,
    url,
    headline,
    dateModified,
    author: { "@type": "Person", "@id": "https://thisistayyab.dev/about", name: "Tayyab Aslam" },
    isPartOf: { "@id": "https://thisistayyab.dev/#website" },
  }
}`}</code>
      </pre>

      <p>
        Need help optimizing Core Web Vitals, fixing App Router performance bottlenecks, or auditing
        Next.js technical SEO? Check out my <Link href="/services">engineering services</Link> or{" "}
        <Link href="/contact">get in touch</Link>.
      </p>
    </>
  )
}
