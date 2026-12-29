import {
  ArrowLeft,
  ArrowRight,
  Database,
  ExternalLink,
  Printer,
  ScanBarcode,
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
  TILLQORIN_APP_URL,
  TILLQORIN_MARKETING_URL,
  tillqorinPageDescription,
  tillqorinPageTitle,
  tillqorinProject,
  tillqorinSeoKeywords,
} from "@/lib/data/tillqorin-project"
import {
  buildPortfolioProjectBreadcrumbJsonLd,
  buildPortfolioProjectSoftwareApplicationJsonLd,
} from "@/lib/portfolio-project-json-ld"
import { buildPageMetadata } from "@/lib/site-metadata"
import { projectImageUrl, SITE_URL } from "@/lib/site"
import { cn } from "@/lib/utils"

export const dynamic = "force-static"

const highlights = [
  "Sales orders, purchases, inventory, and accounts in one unified retail web app",
  "Real-time analytics dashboard tracking revenue, expenses, and net profit trends",
  "Thermal (80mm/58mm), A4, and A5 invoice printing with branded store receipts",
  "Barcode label generation and one-click Excel export across financial reports",
  "Deployed in production at pos.taylancetech.com with a Supabase-backed API and PostgreSQL row-level security",
] as const

const architectureDecisions = [
  {
    icon: Database,
    title: "Atomic checkout via complete_pos_sale RPC",
    detail:
      "Handling a sale across separate frontend inserts for invoices, line items, and stock updates breaks whenever a network blip occurs mid-checkout or two registers sell the last unit together. Tillqorin routes every checkout through a single PostgreSQL RPC function using SELECT ... FOR UPDATE row locking so invoice creation and stock deduction commit or roll back atomically.",
  },
  {
    icon: ShieldCheck,
    title: "Immutable stock ledger & Row-Level Security",
    detail:
      "Rather than mutating a single quantity column blindly, completed sales, customer returns, and supplier purchases write append-only stock_movements audit rows alongside updated product quantities and account balances inside PostgreSQL, scoped per store under Supabase Row-Level Security policies.",
  },
  {
    icon: Printer,
    title: "Browser-native thermal & B2B print engine",
    detail:
      "Dedicated print stylesheets and layout templates render 80mm and 58mm thermal POS receipt rolls alongside standard A4 and A5 B2B tax invoices straight from the browser, eliminating clunky desktop driver plugins while keeping store branding, tax lines, and barcode labels crisp on retail printers.",
  },
  {
    icon: ScanBarcode,
    title: "Keyboard-first register & reporting",
    detail:
      "USB and Bluetooth barcode scanners emit rapid EAN/UPC keystrokes followed by Enter in under 40 milliseconds. Keeping an indexed product catalog warm in client memory allows synchronous cart updates with zero spinner wait, paired with split cash/card tender flows, profit analytics, and one-click Excel export.",
  },
] as const

const tillqorinFaq = [
  {
    question: "How does Tillqorin prevent inventory drift during simultaneous sales?",
    answer:
      "Every completed sale, return, and supplier purchase executes inside a single PostgreSQL transaction via a Supabase RPC function, writing an immutable stock_movements ledger row and updating stock levels atomically.",
  },
  {
    question: "Does Tillqorin support both 80mm thermal receipt printers and A4 invoices?",
    answer:
      "Yes. Tillqorin includes dedicated print layout templates for 80mm and 58mm thermal POS receipt printers as well as standard A4 and A5 B2B tax invoices directly from the browser.",
  },
  {
    question: "Can I hire you to build a custom POS, ERP, or multi-tenant retail SaaS?",
    answer:
      "Yes. I architect and ship custom retail POS systems, inventory management platforms, and B2B billing software using React, Next.js, Node.js, and PostgreSQL.",
  },
] as const

export const metadata: Metadata = buildPageMetadata({
  title: tillqorinPageTitle,
  description: tillqorinPageDescription,
  canonicalPath: "/projects/tillqorin",
  keywords: tillqorinSeoKeywords,
  openGraph: {
    title: "Tillqorin POS: Commerce OS | Built by Tayyab",
    description: tillqorinPageDescription,
  },
  ogImage: {
    url: projectImageUrl(tillqorinProject.image),
    alt: tillqorinProject.imageAlt,
    width: 1280,
    height: 720,
    type: "image/jpeg",
  },
  twitter: {
    title: "Tillqorin POS: Commerce OS Built by Tayyab",
    description: tillqorinPageDescription,
  },
})

export default function TillqorinProjectPage() {
  const breadcrumbJsonLd = buildPortfolioProjectBreadcrumbJsonLd(SITE_URL, tillqorinProject)

  return (
    <>
      <JsonLd data={buildPortfolioProjectSoftwareApplicationJsonLd(tillqorinProject, SITE_URL)} />
      {breadcrumbJsonLd ? <JsonLd data={breadcrumbJsonLd} /> : null}
      <JsonLd data={buildFaqJsonLd(tillqorinFaq)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${SITE_URL}/projects/tillqorin#webpage`,
          name: tillqorinPageTitle,
          description: tillqorinPageDescription,
          url: `${SITE_URL}/projects/tillqorin`,
          isPartOf: {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: SITE_URL,
            name: "Tayyab | Full Stack Developer",
          },
          about: { "@id": `${SITE_URL}/projects/tillqorin` },
          mainEntity: { "@id": `${SITE_URL}/projects/tillqorin` },
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: projectImageUrl(tillqorinProject.image),
            caption: tillqorinProject.imageAlt,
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
          Full-stack product · POS &amp; commerce platform
        </p>

        <h1 className="mt-3 text-[clamp(1.85rem,5vw,2.75rem)] font-bold tracking-tight text-white">
          Tillqorin: POS &amp; Commerce OS for Retail
        </h1>

        <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg sm:leading-[1.85]">
          {tillqorinProject.description}
        </p>

        <div className="relative isolate mt-8 aspect-[16/10] overflow-hidden rounded-2xl border-0 glass-rim bg-[linear-gradient(135deg,#12141c,#1a1d2b)]">
          <OptimizedPicture
            src={tillqorinProject.image}
            alt={tillqorinProject.imageAlt}
            title={tillqorinProject.imageTitle}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>

        <section className="mt-10" aria-labelledby="tillqorin-stack-choice-heading">
          <h2 id="tillqorin-stack-choice-heading" className="text-lg font-semibold text-white">
            Why React + Vite + Express + Supabase (instead of Next.js)
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            <p>
              I use Next.js App Router regularly for public web platforms, including this portfolio.
              For Tillqorin POS, however, a React and Vite single-page workspace backed by a
              dedicated Node.js + Express REST API and Supabase PostgreSQL was the cleaner fit for
              three operational reasons:
            </p>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-400/80"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-slate-200">
                    No public SEO need inside the register:
                  </strong>{" "}
                  Every POS workflow sits behind authentication. A cashier opens the tab in the
                  morning and runs a stateful desktop or tablet workspace all day, so per-route
                  server rendering adds zero practical value.
                </span>
              </li>
              <li className="flex gap-3">
                <span
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-400/80"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-slate-200">
                    Synchronous barcode scanner responsiveness:
                  </strong>{" "}
                  Hardware barcode scanners act as keyboard wedges typing SKU codes in bursts under
                  40 milliseconds. Holding the catalog index in client memory adds scanned items in
                  a single render frame without round-trip latency.
                </span>
              </li>
              <li className="flex gap-3">
                <span
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-400/80"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-slate-200">
                    Explicit API boundary for financial writes:
                  </strong>{" "}
                  Routing checkouts, invoice numbering, refunds, and stock adjustments through
                  Express provides strict request validation, audit logging, and one single
                  transactional gate into PostgreSQL.
                </span>
              </li>
            </ul>
          </div>
        </section>

        <section className="mt-10" aria-labelledby="tillqorin-highlights-heading">
          <h2 id="tillqorin-highlights-heading" className="text-lg font-semibold text-white">
            What Tillqorin includes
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

        <section className="mt-12" aria-labelledby="tillqorin-arch-heading">
          <h2 id="tillqorin-arch-heading" className="text-lg font-semibold text-white">
            Architecture &amp; engineering decisions
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {architectureDecisions.map(({ icon: Icon, title, detail }) => (
              <GlassSurface
                key={title}
                rim="blue"
                className={cn(navGlassClassName, "rounded-2xl p-5")}
              >
                <div className="mb-3 flex items-center gap-2.5">
                  <Icon className="size-4.5 shrink-0 text-cyan-300" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-white sm:text-base">{title}</h3>
                </div>
                <p className="text-xs leading-relaxed text-slate-400 sm:text-sm">{detail}</p>
              </GlassSurface>
            ))}
          </div>
        </section>

        <section className="mt-12" aria-labelledby="tillqorin-reliability-heading">
          <h2 id="tillqorin-reliability-heading" className="text-lg font-semibold text-white">
            Operational trade-offs &amp; retail reliability
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            <p>
              Retail counters do not forgive slow spinners or silent math errors when customers are
              queued up. Splitting cash and card tender, applying discounts, recalculating tax, and
              printing a clean 80mm receipt must feel instantaneous while still guaranteeing strong
              consistency on the backend.
            </p>
            <p>
              Enforcing row-level locks inside PostgreSQL protects concurrent registers from
              overselling final inventory units, while predictable browser print CSS removes the
              fragility of proprietary receipt-printer SDKs across Windows tablets, laptops, and
              shared store terminals. Every sale, purchase, return, and account balance mutation
              traces directly back to a committed database record.
            </p>
          </div>
        </section>

        <section className="mt-10" aria-labelledby="tillqorin-stack-heading">
          <h2 id="tillqorin-stack-heading" className="text-lg font-semibold text-white">
            Stack
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tillqorin technologies">
            {tillqorinProject.tags.map((tag) => (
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

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={TILLQORIN_MARKETING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(ctaPrimaryClassName, "text-[0.88rem] px-5 py-3")}
          >
            Product page
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
          <a
            href={TILLQORIN_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(ctaPrimaryClassName, "text-[0.88rem] px-5 py-3")}
          >
            Live POS app
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
          <CtaLink
            href="/blog/how-i-built-tillqorin-pos-commerce-os"
            variant="secondary"
            title="Read the engineering article on how I built Tillqorin POS"
          >
            Read engineering deep-dive
            <ArrowRight className="size-4" aria-hidden="true" />
          </CtaLink>
        </div>

        <p className="mt-8 text-sm leading-relaxed text-slate-500">
          Tillqorin is a full stack web application I architected, built, and shipped end to end,
          from the database schema and REST API to the retail dashboard and invoice printing system.
        </p>

        <div className="mt-12">
          <FaqSection
            headingId="tillqorin-faq-heading"
            title="Tillqorin POS: Technical FAQ"
            description="Architecture and custom POS development questions."
            items={tillqorinFaq}
          />
        </div>

        <div className="relative isolate mt-12 rounded-2xl border-0 glass-rim bg-gradient-to-br from-cyan-500/[0.07] via-slate-900/60 to-violet-500/[0.07] p-6">
          <h2 className="text-base font-semibold text-white sm:text-lg">
            Need a custom POS, billing system, or retail SaaS platform?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            I build custom inventory, invoicing, and multi-branch POS platforms with React,
            Next.js, Node.js, and Supabase. Let&apos;s scope your requirements.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <CtaLink href="/contact?project=POS+%26+Commerce+Platform" title="Discuss a POS or SaaS project">
              Start a Similar Project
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
