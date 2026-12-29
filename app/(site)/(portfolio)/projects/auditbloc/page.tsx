import {
  ArrowLeft,
  ArrowRight,
  Cpu,
  ExternalLink,
  Lock,
  ScanSearch,
  ShieldCheck,
} from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { CtaLink } from "@/components/site/cta-link"
import { buildFaqJsonLd } from "@/components/site/faq-json-ld"
import { FaqSection } from "@/components/site/faq-section"
import { GlassSurface } from "@/components/site/glass-surface"
import { JsonLd } from "@/components/site/json-ld"
import { OptimizedPicture } from "@/components/site/optimized-picture"
import { ctaPrimaryClassName, navGlassClassName } from "@/components/site/site-styles"
import {
  AUDITBLOC_URL,
  auditblocPageDescription,
  auditblocPageTitle,
  auditblocProject,
  auditblocSeoKeywords,
} from "@/lib/data/auditbloc-project"
import {
  buildPortfolioProjectBreadcrumbJsonLd,
  buildPortfolioProjectSoftwareApplicationJsonLd,
} from "@/lib/portfolio-project-json-ld"
import { buildPageMetadata } from "@/lib/site-metadata"
import { projectImageUrl, SITE_URL } from "@/lib/site"
import { cn } from "@/lib/utils"

export const dynamic = "force-static"

const architecturePillars = [
  {
    icon: ScanSearch,
    title: "Playwright + axe-core live browser engine",
    description:
      "Each scan launches a real headless Chromium session via Playwright, waits for client hydration and styling to settle, and injects axe-core directly against the live rendered DOM. Unlike static HTML linters, it evaluates computed CSS color contrast, unique IDs, accessible form labels, ARIA state rules, and dynamic client components.",
  },
  {
    icon: ShieldCheck,
    title: "GDPR cookie & AI disclosure checks",
    description:
      "Beyond WCAG 2.1/2.2 checks, the scanner inspects pre-consent cookies and tracker behavior alongside AI transparency and content disclosure signals. Findings are grouped into scored, shareable reports so engineers and stakeholders can prioritize critical blockers before legal or procurement reviews.",
  },
  {
    icon: Lock,
    title: "Custom SMTP + Redis encrypted OTP auth",
    description:
      "Rather than relying on default magic-link emails, signup and password-reset flows issue 6-digit verification codes through Nodemailer SMTP. Pending passwords are encrypted with CODE_ENCRYPTION_KEY inside Redis (Upstash or self-hosted) with short expiry windows, and verified accounts are finalized through the Supabase Admin API.",
  },
  {
    icon: Cpu,
    title: "Dockerized runtime & optional AI enrichment",
    description:
      "Headless Chromium carries heavier memory overhead than typical Node.js routes, so the scanner packages cleanly in Docker for predictable server sizing and clean browser teardown between runs. Optional Hugging Face Inference API enrichment turns raw rule identifiers into plain-English remediation guidance when HF_TOKEN is configured.",
  },
] as const

const highlights = [
  "Scans websites for WCAG accessibility issues automatically",
  "Checks GDPR cookie banners and AI content disclosure",
  "Uses Playwright to control browsers like a real user",
  "Free for anyone to use - no account required",
  "Shows results in a clear, easy-to-understand dashboard",
  "Includes detailed guides on accessibility and compliance",
] as const

const techStack = [
  "Next.js 16 with App Router",
  "React 19 and TypeScript",
  "Playwright for browser automation",
  "axe-core for accessibility testing",
  "Supabase for authentication and database",
  "Redis for email verification codes",
  "Nodemailer for sending emails",
  "Tailwind CSS for styling",
  "Docker for deployment",
] as const

const auditblocFaq = [
  {
    question: "How does AuditBloc scan websites for WCAG accessibility violations?",
    answer:
      "AuditBloc launches a real headless Chromium browser via Playwright, waits for client-side hydration to settle, and injects @axe-core/playwright against the live DOM to detect WCAG 2.1 and 2.2 Level A/AA issues, GDPR cookie banner behavior, and AI disclosure metadata.",
  },
  {
    question: "Why use Playwright and axe-core instead of static HTML linters?",
    answer:
      "Static HTML linters cannot evaluate computed CSS color contrast, dynamic client-rendered modals, or ARIA state transitions. Running axe-core inside Playwright tests the exact DOM and CSS cascade a real user's browser renders.",
  },
  {
    question: "Can you audit and remediate our existing Next.js or React app for ADA Title II / WCAG 2.2 AA?",
    answer:
      "Yes. I provide hands-on WCAG 2.1/2.2 AA code remediation, keyboard navigation fixes, and automated Playwright + axe-core CI pipelines for engineering teams and public-sector vendors.",
  },
] as const

export const metadata: Metadata = buildPageMetadata({
  title: auditblocPageTitle,
  description: auditblocPageDescription,
  canonicalPath: "/projects/auditbloc",
  keywords: auditblocSeoKeywords,
  openGraph: {
    title: "AuditBloc: Accessibility Scanner I Built",
    description: auditblocPageDescription,
  },
  ogImage: {
    url: projectImageUrl(auditblocProject.image),
    alt: auditblocProject.imageAlt,
    width: 1280,
    height: 642,
    type: "image/jpeg",
  },
  twitter: {
    title: "AuditBloc: Accessibility Scanner I Built",
    description: auditblocPageDescription,
  },
})

export default function AuditblocProjectPage() {
  const breadcrumbJsonLd = buildPortfolioProjectBreadcrumbJsonLd(SITE_URL, auditblocProject)

  return (
    <>
      <JsonLd data={buildPortfolioProjectSoftwareApplicationJsonLd(auditblocProject, SITE_URL)} />
      {breadcrumbJsonLd ? <JsonLd data={breadcrumbJsonLd} /> : null}
      <JsonLd data={buildFaqJsonLd(auditblocFaq)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${SITE_URL}/projects/auditbloc#webpage`,
          name: auditblocPageTitle,
          description: auditblocPageDescription,
          url: `${SITE_URL}/projects/auditbloc`,
          isPartOf: {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: SITE_URL,
            name: "Tayyab | Full Stack Developer",
          },
          about: { "@id": `${SITE_URL}/projects/auditbloc` },
          mainEntity: { "@id": `${SITE_URL}/projects/auditbloc` },
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: projectImageUrl(auditblocProject.image),
            caption: auditblocProject.imageAlt,
          },
        }}
      />

      <article className="relative mx-auto max-w-3xl px-5 py-24 sm:px-6 lg:px-8">
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All projects
        </Link>

        <p className="text-xs font-semibold tracking-[0.2em] text-violet-300/80 uppercase">
          Full-stack product · Web accessibility &amp; compliance scanner
        </p>

        <h1 className="mt-3 text-[clamp(1.85rem,5vw,2.75rem)] font-bold tracking-tight text-white">
          AuditBloc: Web Accessibility Scanner
        </h1>

        <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg sm:leading-[1.85]">
          I built AuditBloc as a free web accessibility and compliance scanner. It audits websites for WCAG accessibility issues, GDPR cookie banner problems, and AI content disclosure, then reports results in a clear dashboard. I used Next.js 16, Playwright for browser automation, axe-core for accessibility testing, and Supabase for the backend.
        </p>

        <div className="relative isolate mt-8 aspect-[16/10] overflow-hidden rounded-2xl border-0 glass-rim bg-[linear-gradient(135deg,#12141c,#1a1d2b)]">
          <OptimizedPicture
            src={auditblocProject.image}
            alt={auditblocProject.imageAlt}
            title={auditblocProject.imageTitle}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>

        <section className="mt-10" aria-labelledby="auditbloc-story-heading">
          <h2 id="auditbloc-story-heading" className="text-lg font-semibold text-white">
            Why I built AuditBloc
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            <p>
              Teams preparing for WCAG 2.1/2.2 AA accessibility deadlines, EU GDPR privacy checks,
              and AI disclosure expectations usually have to stitch together three disconnected
              checks: a browser DevTools audit, a cookie inspector, and a manual content review.
              Static HTML linters miss issues created by client-side hydration, modal focus traps,
              and computed CSS contrast ratios.
            </p>
            <p>
              I built AuditBloc to consolidate those mechanical checks into one fast, publicly
              accessible web scanner backed by a real Chromium browser. A visitor enters a URL,
              receives a clear score breakdown without creating an account, and can jump straight
              into detailed remediation guides explaining how to fix each rule in production code.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="auditbloc-arch-heading">
          <h2 id="auditbloc-arch-heading" className="text-lg font-semibold text-white">
            Architecture &amp; scanning pipeline
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {architecturePillars.map(({ icon: Icon, title, description }) => (
              <GlassSurface
                key={title}
                rim="blue"
                className={cn(navGlassClassName, "rounded-2xl p-5")}
              >
                <div className="mb-3 flex items-center gap-2.5">
                  <Icon className="size-4.5 shrink-0 text-cyan-300" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-white sm:text-base">{title}</h3>
                </div>
                <p className="text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {description}
                </p>
              </GlassSurface>
            ))}
          </div>
        </section>

        <section className="mt-12" aria-labelledby="auditbloc-tradeoffs-heading">
          <h2 id="auditbloc-tradeoffs-heading" className="text-lg font-semibold text-white">
            Engineering trade-offs &amp; honest coverage boundaries
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            <p>
              Automated accessibility tools cannot truthfully claim 100% WCAG compliance. Published
              research from Deque across millions of axe-core audits shows automated rules identify
              roughly 57% of issue volume found in real-world sites (covering about 30% to 40% of
              WCAG 2.1 success criteria by count), because deterministic problems like missing alt
              text, unlabeled inputs, invalid ARIA roles, and low contrast repeat frequently across
              pages.
            </p>
            <p>
              AuditBloc frames its output honestly around that boundary: use Playwright and
              axe-core to catch mechanical regressions automatically before deployment, then dedicate
              manual review to semantic alt-text accuracy, keyboard focus order across multi-step
              forms, screen-reader announcement timing, and business-specific privacy policies.
            </p>
            <p>
              Separating scan execution from authentication storage (via Supabase service-role
              writes on the server, short-lived Redis verification codes, and Dockerized Chromium
              processes) also keeps anonymous scan traffic isolated while allowing registered teams
              to persist historical reports cleanly.
            </p>
          </div>
        </section>

        <section className="mt-10" aria-labelledby="auditbloc-highlights-heading">
          <h2 id="auditbloc-highlights-heading" className="text-lg font-semibold text-white">
            What I built
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            {highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-violet-400/80"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="auditbloc-stack-heading">
          <h2 id="auditbloc-stack-heading" className="text-lg font-semibold text-white">
            Stack
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="AuditBloc technologies">
            {auditblocProject.tags.map((tag) => (
              <li key={tag.label}>
                <span
                  className={
                    tag.variant === "feature"
                      ? "relative isolate inline-flex rounded-full border-0 glass-rim glass-rim-tag bg-cyan-500/[0.06] px-3 py-1 text-sm font-medium text-cyan-300/90"
                      : "relative isolate inline-flex rounded-full border-0 glass-rim glass-rim-tag bg-white/[0.04] px-3 py-1 text-sm font-medium text-slate-300"
                  }
                >
                  {tag.label}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="auditbloc-tech-heading">
          <h2 id="auditbloc-tech-heading" className="text-lg font-semibold text-white">
            Technologies I used
          </h2>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-400 sm:text-base">
            {techStack.map((tech) => (
              <li key={tech} className="flex gap-3">
                <span
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-400/80"
                  aria-hidden="true"
                />
                {tech}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={AUDITBLOC_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(ctaPrimaryClassName, "text-[0.88rem] px-5 py-3")}
          >
            Live scanner
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
          <CtaLink
            href="/blog/automated-accessibility-testing-axe-core-playwright"
            variant="secondary"
            title="Read how I built automated accessibility scanning with Playwright and axe-core"
          >
            Playwright + axe-core guide
            <ArrowRight className="size-4" aria-hidden="true" />
          </CtaLink>
          <CtaLink
            href="/blog/ada-title-ii-web-accessibility-deadline-2027"
            variant="secondary"
            title="Read the ADA Title II April 2027 web accessibility compliance roadmap"
          >
            ADA Title II 2027 roadmap
            <ArrowRight className="size-4" aria-hidden="true" />
          </CtaLink>
        </div>

        <p className="mt-8 text-sm leading-relaxed text-slate-500">
          AuditBloc is a full stack web application I built and maintain, from the Playwright
          scanning engine to the user interface and all the educational content.
        </p>

        <div className="mt-12">
          <FaqSection
            headingId="auditbloc-faq-heading"
            title="AuditBloc: Accessibility & Compliance FAQ"
            description="How automated WCAG scanning works and how I help teams reach compliance."
            items={auditblocFaq}
          />
        </div>

        <div className="relative isolate mt-12 rounded-2xl border-0 glass-rim bg-gradient-to-br from-cyan-500/[0.07] via-slate-900/60 to-violet-500/[0.07] p-6">
          <h2 className="text-base font-semibold text-white sm:text-lg">
            Need automated Playwright testing, WCAG compliance, or a SaaS scanner?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            I help teams remediate WCAG 2.2 accessibility issues, automate browser workflows with
            Playwright, and ship compliant Next.js applications.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <CtaLink href="/contact?project=Accessibility+Audit+or+Playwright+Automation" title="Discuss an accessibility or automation project">
              Book an Audit or Build a Tool
              <ArrowRight className="size-[1.05rem]" aria-hidden="true" />
            </CtaLink>
            <CtaLink href="/projects" variant="secondary" title="View all portfolio projects">
              View all projects
            </CtaLink>
          </div>
        </div>
      </article>
    </>
  )
}
