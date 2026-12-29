import type { BlogAuthor, BlogPostMeta } from "@/lib/blog/types"

/** Matches the `Person` entity in `lib/person-json-ld.ts` so author signals consolidate. */
export const BLOG_AUTHOR: BlogAuthor = {
  name: "Tayyab Aslam",
  avatarUrl: "/images/avatar.webp",
}

/**
 * Single source of truth for blog metadata. Each entry needs a matching body
 * component registered in `lib/blog/content/index.ts`, which fails the build
 * if one is missing.
 *
 * Publishing a post: add the entry and its body component, then deploy.
 * Retiring a post: remove both and add a permanent redirect in `next.config.ts`
 * to the closest related page.
 */
export const BLOG_POSTS: readonly BlogPostMeta[] = [
  {
    slug: "expo-sqlite-migrations-testing-node-sqlite",
    title: "Expo SQLite Migrations & Testing Without an Emulator Using node:sqlite",
    excerpt:
      "Run crash-safe expo-sqlite schema migrations with PRAGMA user_version and test real SQL constraints in memory using Node.js node:sqlite without mocks or an emulator.",
    coverImage: "/images/blog/expo-sqlite-migrations-testing-node-sqlite.webp",
    publishedAt: "2026-12-24T11:00:00Z",
    updatedAt: "2026-12-24T11:00:00Z",
    readTimeMinutes: 7,
    seoTitle: "Expo SQLite Migrations & Testing With node:sqlite",
    seoDescription:
      "Build transactional expo-sqlite migrations with PRAGMA user_version and run real SQL tests in memory using Node.js node:sqlite, no emulator needed.",
    seoKeywords: [
      "expo-sqlite migrations",
      "expo-sqlite testing",
      "node:sqlite DatabaseSync",
      "PRAGMA user_version migration",
      "React Native SQLite testing",
      "SQLite offline-first mobile app",
      "withExclusiveTransactionAsync foreign keys",
    ],
    tags: ["React Native", "Full Stack"],
    faq: [
      {
        question: "Which Node.js version includes node:sqlite without a CLI flag?",
        answer:
          "Node.js added node:sqlite experimentally in v22.5.0 behind --experimental-sqlite, and unflagged it in v22.13.0 and v23.4.0. All migration and rollback examples in this article run without flags on Node.js v24.21.0.",
      },
      {
        question: "Why does PRAGMA user_version fail when passed a bound parameter?",
        answer:
          "SQLite's parser rejects parameter placeholders in PRAGMA statements, throwing \"near \"?\": syntax error\". Validate that each migration version is a positive integer before interpolating it into PRAGMA user_version = N.",
      },
      {
        question: "Does PRAGMA foreign_keys = ON stay active inside withExclusiveTransactionAsync?",
        answer:
          "No. In expo-sqlite, withExclusiveTransactionAsync executes on a separate database connection that does not inherit connection-level pragmas like foreign_keys, and SQLite ignores attempts to toggle foreign_keys inside an active transaction. Use withTransactionAsync after setting pragmas on open when foreign key enforcement is required.",
      },
      {
        question: "How do I test an upgrade from schema v2 to v3 with node:sqlite?",
        answer:
          "Open a fresh DatabaseSync(':memory:') adapter, run migrate(db, migrations.slice(0, 2)), insert realistic v2 rows, and then call migrate(db, migrations). Assert both that existing rows survived untouched and that the new v3 columns or indexes behave as expected.",
      },
    ],
  },
  {
    slug: "competitive-programming-leetcode-journey-2027",
    title: "1,150 LeetCode Problems Later: The Truth About Competitive Programming Before 2027",
    excerpt:
      "My 1,150-problem LeetCode journey in C++: what competitive programming really teaches, where it falls short, and how to prepare DSA for 2027.",
    coverImage: "/images/blog/competitive-programming-leetcode-journey-2027.webp",
    publishedAt: "2026-12-19T09:00:00Z",
    updatedAt: "2026-12-21T16:20:00Z",
    readTimeMinutes: 5,
    seoTitle: "Competitive Programming & 1,150 LeetCode Problems (2027)",
    seoDescription:
      "My 1,150-problem LeetCode journey: what competitive programming really teaches, where it falls short, and how to prepare DSA for 2027.",
    seoKeywords: [
      "competitive programming",
      "LeetCode journey",
      "1,150 LeetCode problems",
      "DSA in 2027",
      "data structures and algorithms",
      "LeetCode in C++",
      "how to practice LeetCode",
      "technical interview preparation 2027",
    ],
    tags: ["Competitive Programming", "Career & Learning"],
    faq: [
      {
        question: "How many LeetCode problems are enough?",
        answer:
          "Enough for what? For most standard interview loops, 150 to 250 problems across the core patterns is plenty, if you can solve them again without looking. The total matters less than you think. I have seen people with 800 solved problems freeze in an interview, and people with 200 do fine. Pick problems that teach a pattern, then revisit them.",
      },
      {
        question: "Is C++ better than Python or JavaScript for LeetCode?",
        answer:
          "No language is best for everyone. I used C++ because it is fast and the STL keeps my data-structure skills sharp. Python is quicker to write. JavaScript fits web work. Pick one for practice and stay with it. Keep a second language fluent for your day job.",
      },
      {
        question: "Does LeetCode help with real jobs?",
        answer:
          "It helps with part of the job: breaking a problem down, spotting edge cases, and talking about time and memory cost. It does not teach APIs, databases, code review, or working with a team. You learn those from projects and real users.",
      },
      {
        question: "Will AI replace DSA interviews by 2027?",
        answer:
          "I do not expect DSA interviews to vanish by 2027. Some companies now add AI-assisted rounds and practical tasks. Many still ask classic algorithm questions. Prepare for both: solid basics and real work you can show.",
      },
      {
        question: "How long does interview preparation take?",
        answer:
          "With 45 to 60 minutes a day, three to six months is a realistic window to get comfortable with common patterns. Start early and you get time for mock interviews and a second pass over weak topics.",
      },
      {
        question: "How do I avoid burnout and rating anxiety?",
        answer:
          "Keep the goal small: one pattern a week, one contest, one honest review. Ratings move up and down for many reasons, so do not treat one contest as a verdict on your skill. Take rest days. Compare what you knew last month with what you know now.",
      },
    ],
  },
  {
    slug: "ada-title-ii-web-accessibility-deadline-2027",
    title: "ADA Title II Web Accessibility: The Deadline Moved to April 2027",
    excerpt:
      "The DOJ extended its web and mobile app rule to April 2027 and April 2028. What changed, who is actually liable, and what to build with the extra year.",
    coverImage: "/images/blog/ada-title-ii-web-accessibility-deadline-2027.webp",
    publishedAt: "2026-10-25T11:05:00Z",
    updatedAt: "2026-12-21T14:40:00Z",
    readTimeMinutes: 7,
    seoTitle: "ADA Title II Web Accessibility Deadline: April 2027",
    seoDescription:
      "DOJ extended ADA Title II web accessibility compliance to April 2027 and 2028. WCAG 2.1 AA scope, the five exceptions, and a month-by-month remediation plan.",
    seoKeywords: [
      "ADA Title II compliance deadline",
      "ADA website accessibility 2027",
      "WCAG 2.1 AA requirement",
      "DOJ web accessibility rule",
      "public sector website accessibility",
      "accessibility remediation plan",
    ],
    tags: ["Accessibility", "Compliance"],
    faq: [
      {
        question: "Did the ADA Title II compliance deadline move?",
        answer:
          "Yes. On April 20, 2026, the Department of Justice issued an interim final rule moving the compliance date for public entities with a population of 50,000 or more from April 24, 2026 to April 26, 2027. Entities under 50,000 and special district governments now have until April 26, 2028.",
      },
      {
        question: "Does ADA Title II apply to private businesses?",
        answer:
          "Directly, no: Title II covers state and local governments. Private businesses are covered by Title III, unless they build or operate web content or mobile apps under contract with a state or local government, in which case the Title II standard flows through the procurement contract.",
      },
      {
        question: "Why WCAG 2.1 AA and not WCAG 2.2?",
        answer:
          "The DOJ locked the technical standard to WCAG 2.1 Level AA when drafting the rule so regulated entities had a fixed specification to build against. Meeting WCAG 2.2 AA automatically satisfies WCAG 2.1 AA because 2.2 is backward-compatible.",
      },
      {
        question: "Can an accessibility overlay widget make a site compliant?",
        answer:
          "No. Overlay widgets do not remediate underlying DOM structure, form labels, keyboard traps, or PDF tags, and the FTC fined a major overlay vendor $1 million in 2025 for deceptive compliance claims.",
      },
    ],
  },
  {
    slug: "ai-overviews-cut-clicks-what-small-sites-should-publish-instead",
    title: "AI Overviews Cut Clicks 58%: What Small Sites Should Publish Instead",
    excerpt:
      "The 2026 data on AI Overviews, llms.txt, and AI referral traffic, and why shipping interactive tools and engineering case studies beats generic blog posts.",
    coverImage:
      "/images/blog/ai-overviews-cut-clicks-what-small-sites-should-publish-instead.webp",
    publishedAt: "2026-10-25T08:15:00Z",
    updatedAt: "2026-12-21T15:10:00Z",
    readTimeMinutes: 5,
    seoTitle: "AI Overviews Cut Clicks 58%: What to Publish Instead",
    seoDescription:
      "AI Overviews cut clicks 58% at position one. What Ahrefs and Similarweb data show, and why shipping interactive tools and deep case studies wins in 2026.",
    seoKeywords: [
      "AI Overviews",
      "AI Overviews click through rate",
      "SEO in 2026",
      "llms.txt",
      "AI referral traffic",
      "answer engine optimization",
      "zero click search",
    ],
    tags: ["SEO & Performance", "AI Search"],
    faq: [
      {
        question: "How much do AI Overviews reduce click-through rate?",
        answer:
          "In Ahrefs' February 2026 study comparing 150,000 keywords triggering AI Overviews against 150,000 informational control keywords using desktop Google Search Console data (Dec 2023 vs. Dec 2025), queries with an AI Overview saw a 58% lower average position-one organic click-through rate.",
      },
      {
        question: "Does llms.txt improve rankings in ChatGPT or Perplexity?",
        answer:
          "On its own, llms.txt is a lightweight machine-readability index rather than a ranking booster. It helps document site structure alongside sitemap.xml and JSON-LD, but real search and AI citations come from original data, live tools, and production case studies.",
      },
      {
        question: "Should a developer portfolio or small SaaS stop writing blog posts?",
        answer:
          "Stop publishing generic definitional essays that summarize existing documentation. Keep publishing original engineering case studies, dated regulatory or benchmark analysis, and interactive tools that require a visit to use.",
      },
    ],
  },
  {
    slug: "how-i-built-tillqorin-pos-commerce-os",
    title: "Case Study: Building Tillqorin POS, a Web Commerce OS for Retail",
    excerpt:
      "How Tillqorin POS was built: React + Vite frontend, Express API, Supabase database, covering inventory, invoicing, thermal receipt printing, and offline-tolerant retail UIs.",
    coverImage: "/images/blog/how-i-built-tillqorin-pos-commerce-os.webp",
    publishedAt: "2026-04-07T13:30:00Z",
    updatedAt: "2026-12-21T10:15:00Z",
    readTimeMinutes: 6,
    seoTitle: "How I Built Tillqorin POS: Web Commerce OS Case Study",
    seoDescription:
      "Case study: building Tillqorin POS with React, Vite, Express, and Supabase, transactions, inventory integrity, thermal receipt printing, and real analytics.",
    seoKeywords: [
      "Tillqorin POS",
      "POS system case study",
      "retail web app development",
      "inventory management build",
      "thermal receipt printing web app",
      "Supabase POS",
      "React commerce application",
    ],
    tags: ["Case Study", "Full Stack"],
    faq: [
      {
        question: "Why did you choose React + Vite over Next.js for Tillqorin POS?",
        answer:
          "A POS register is an authenticated, long-lived single-page workspace behind a login screen. It does not need public URL indexing, and a Vite SPA keeps the client bundle lean and fast for barcode-scanner and keyboard-driven checkout workflows.",
      },
      {
        question: "Why keep an Express API server when using Supabase?",
        answer:
          "Transactional multi-table checkouts, server-side invoice number sequences, and background jobs like email receipts and CSV exports are cleaner to test, version, and secure in a dedicated Node.js + Express layer than scattering logic across client calls.",
      },
      {
        question: "How does thermal receipt printing work from a browser?",
        answer:
          "Tillqorin uses dedicated print stylesheets (@media print) sized to 80mm and 58mm thermal rolls with monospace alignment, zero margins, and page-break controls so cashiers can print cleanly through the standard browser print dialog.",
      },
    ],
  },
  {
    slug: "automated-accessibility-testing-axe-core-playwright",
    title: "Automated Web Accessibility Testing with axe-core and Playwright",
    excerpt:
      "How to automate WCAG accessibility audits with Playwright and axe-core: setup, custom rules, CI integration, GDPR cookie checks, and what automation still cannot catch.",
    coverImage: "/images/blog/automated-accessibility-testing-axe-core-playwright.webp",
    publishedAt: "2026-03-18T10:05:00Z",
    updatedAt: "2026-12-21T11:30:00Z",
    readTimeMinutes: 7,
    seoTitle: "Automated Accessibility Testing: axe-core & Playwright",
    seoDescription:
      "Automate WCAG audits with Playwright and axe-core: setup, multi-state scanning, cookie banner checks, CI integration, and manual test limits.",
    seoKeywords: [
      "automated accessibility testing",
      "axe-core Playwright",
      "WCAG compliance checker",
      "accessibility audit automation",
      "GDPR cookie banner testing",
      "web accessibility scanner",
      "AuditBloc",
    ],
    tags: ["Accessibility", "SEO & Performance"],
    faq: [
      {
        question: "What percentage of WCAG issues can axe-core catch automatically?",
        answer:
          "Roughly 30% to 40% of WCAG criteria by count, and up to 50% of common real-world violations by volume. The remaining criteria require human judgment on reading order, alt-text accuracy, and keyboard usability.",
      },
      {
        question: "Does passing an automated axe-core scan make a website ADA compliant?",
        answer:
          "No. Passing an automated scan eliminates the machine-detectable violations that trigger most demand letters, but full WCAG 2.1 AA compliance also requires manual keyboard and screen-reader verification.",
      },
      {
        question: "Why run axe-core inside Playwright instead of a static HTML checker?",
        answer:
          "Playwright renders the real page in a headless browser, executes client-side JavaScript, computes actual CSS contrast ratios, and lets you open modals, drawers, and form error states before running axe-core.",
      },
    ],
  },
  {
    slug: "webrtc-peer-to-peer-file-transfer-tutorial",
    title: "WebRTC Peer-to-Peer File Transfer: How to Build It (Relay Case Study)",
    excerpt:
      "Build browser-to-browser file transfer with WebRTC data channels, signaling explained, chunking large files, why no server sees the data, and privacy-by-design architecture.",
    coverImage: "/images/blog/webrtc-peer-to-peer-file-transfer-tutorial.webp",
    publishedAt: "2026-02-09T15:40:00Z",
    updatedAt: "2026-12-21T12:45:00Z",
    readTimeMinutes: 6,
    seoTitle: "WebRTC Peer-to-Peer File Transfer Tutorial (with Relay)",
    seoDescription:
      "Build browser-to-browser file transfer with WebRTC: signaling, NAT traversal, chunked transfers, buffered channels, and a privacy-first architecture case study.",
    seoKeywords: [
      "WebRTC file transfer",
      "peer to peer file sharing browser",
      "WebRTC data channels",
      "Socket.IO tutorial",
      "privacy-first file transfer",
      "WebRTC signaling",
      "Relay app",
    ],
    tags: ["Real-Time & WebRTC", "Case Study"],
    faq: [
      {
        question: "Are WebRTC data channels encrypted by default?",
        answer:
          "Yes. Every WebRTC data channel is mandatorily encrypted end-to-end between the two browsers using DTLS (Datagram Transport Layer Security). Neither the signaling server nor STUN servers can read the payload.",
      },
      {
        question: "Why do you need backpressure control when sending files over WebRTC?",
        answer:
          "Reading a multi-hundred-megabyte file from disk is much faster than network upload speed. Monitoring RTCDataChannel.bufferedAmountLowThreshold prevents the sender's SCTP buffer from overflowing and dropping the channel.",
      },
      {
        question: "What happens when two peers are behind strict symmetric NATs?",
        answer:
          "Direct peer-to-peer hole punching via STUN fails on symmetric NATs (roughly 10% to 15% of enterprise or cellular networks), requiring a TURN relay server that forwards the DTLS-encrypted packets without decrypting them.",
      },
    ],
  },
  {
    slug: "core-web-vitals-optimization-nextjs-guide",
    title: "Core Web Vitals & Technical SEO for Next.js: The Complete Guide",
    excerpt:
      "Fixing LCP, INP, and CLS in Next.js, plus the technical SEO checklist that goes with them: canonicals, structured data, sitemaps, hreflang, and migrations.",
    coverImage: "/images/blog/core-web-vitals-optimization-nextjs-guide.webp",
    publishedAt: "2026-01-14T09:25:00Z",
    updatedAt: "2026-12-21T15:50:00Z",
    readTimeMinutes: 5,
    seoTitle: "Core Web Vitals & Technical SEO for Next.js: Full Guide",
    seoDescription:
      "Practical Core Web Vitals fixes for Next.js and the technical SEO checklist that ships with them: LCP, INP, CLS, canonicals, JSON-LD, and sitemaps.",
    seoKeywords: [
      "Core Web Vitals",
      "Next.js performance optimization",
      "LCP optimization",
      "INP interaction to next paint",
      "CLS fix",
      "Next.js image optimization",
      "technical SEO checklist",
      "structured data JSON-LD",
      "sitemap best practices",
      "llms.txt",
      "canonical tags",
      "hreflang",
    ],
    tags: ["SEO & Performance", "Next.js"],
    faq: [
      {
        question: "Why does my Lighthouse score say 98 while Search Console says Core Web Vitals failed?",
        answer:
          "Lighthouse is a single synthetic lab run on simulated hardware, whereas Google Search Console reports the 75th percentile of real user Chrome sessions (CrUX) across real mobile devices, networks, and geographic regions.",
      },
      {
        question: "What are the passing thresholds for LCP, INP, and CLS?",
        answer:
          "At the 75th percentile of real-user page loads, Largest Contentful Paint (LCP) must be 2.5 seconds or under, Interaction to Next Paint (INP) must be 200 milliseconds or under, and Cumulative Layout Shift (CLS) must be 0.1 or under.",
      },
      {
        question: "Should sitemap lastmod use the build timestamp?",
        answer:
          "No. Setting every URL's lastmod to the deployment time trains crawlers to distrust your sitemap freshness signals. Only update lastmod when the page's primary content meaningfully changes.",
      },
    ],
  },
]
