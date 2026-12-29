import { ArrowLeft, ArrowRight, FileText, Lock, ShieldCheck, Smartphone } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { RiGithubFill } from "react-icons/ri"

import { CtaLink } from "@/components/site/cta-link"
import { buildFaqJsonLd } from "@/components/site/faq-json-ld"
import { FaqSection } from "@/components/site/faq-section"
import { GlassSurface } from "@/components/site/glass-surface"
import { JsonLd } from "@/components/site/json-ld"
import { OptimizedPicture } from "@/components/site/optimized-picture"
import {
  ctaPrimaryClassName,
  ctaSecondaryClassName,
  navGlassClassName,
} from "@/components/site/site-styles"
import {
  SUFFICE_PRIVACY_POLICY_URL,
  SUFFICE_REPO,
  sufficePageDescription,
  sufficePageTitle,
  sufficeProject,
  sufficeScreenshots,
  sufficeSeoKeywords,
} from "@/lib/data/suffice-project"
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
    icon: Smartphone,
    title: "Local-first SQLite & integer money math",
    description:
      "Every transaction, budget, debt, and recurring bill lives inside a private on-device expo-sqlite database backed by versioned migrations, table indexes, and transactional writes. Amounts are stored as integers in each ISO 4217 currency's minor unit (supporting 0, 2, or 3 decimals) so monthly reports and safe-to-spend calculations never suffer floating-point rounding drift.",
  },
  {
    icon: ShieldCheck,
    title: "Zero accounts, zero tracking, zero network calls",
    description:
      "Suffice requires no sign-up, no bank credentials, and ships without analytics, ad, or crash-reporting SDKs. Android OS cloud backup is explicitly turned off (android.allowBackup: false) so financial SQLite rows are not synced to Google Drive automatically.",
  },
  {
    icon: Lock,
    title: "Honest device-level biometric app lock",
    description:
      "Optional Face ID, Touch ID, fingerprint, or device passcode protection uses expo-local-authentication so the OS performs authentication and Suffice only sees a pass/fail result. The app documentation states transparently that app lock is an access barrier protected by the OS sandbox and device encryption rather than separate SQLite encryption.",
  },
  {
    icon: FileText,
    title: "On-device reports, reminders & backups",
    description:
      "Users can schedule local bill and month-end reminders via expo-notifications (enableRemoteNotifications: false, with zero amounts shown in notifications), generate clean monthly PDF statements via expo-print, or export CSV and JSON backups through the system share sheet and expo-document-picker.",
  },
] as const

const highlights = [
  "Answers one daily question on launch: Safe to spend today (remaining monthly budget minus upcoming bills divided across remaining days)",
  "Fast amount-first entry sheet with optional fee tracking, category chips, accounts, places, and undo-friendly activity history",
  "Supports budgets, multi-currency debts (credit cards, loans, mortgages with APR and due dates), and recurring bill reminders",
  "Built with Expo SDK 58, React Native 0.88, React 19, TypeScript 6, Expo Router, Reanimated 4, React Native SVG, and Jest tests",
  "Version 1.0.1 (com.taylancetech.suffice) packaged with EAS Build and store graphics for Google Play internal/closed testing",
] as const

const techStack = [
  "Expo SDK 58 & Expo Router (typed routes with React Compiler enabled)",
  "React Native 0.88, React 19, TypeScript 6, and Reanimated 4",
  "expo-sqlite for relational local storage, migrations, and transactional writes",
  "expo-local-authentication for biometric & device passcode App Lock",
  "expo-notifications (local scheduling only) with push notifications disabled",
  "expo-print, expo-sharing, expo-document-picker, and expo-localization",
  "React Native SVG for spending trends & rings, plus Jest domain unit tests",
] as const

const sufficeFaq = [
  {
    question: "How does Suffice store financial data without a backend server?",
    answer:
      "Suffice uses expo-sqlite to store all transactions, accounts, debts, categories, budgets, and recurring bills locally in the app's private device storage. Money values are persisted as minor-unit integers per ISO 4217 currency with schema migrations and indexes, and the app makes zero network calls.",
  },
  {
    question: "Is Suffice live on the Google Play Store right now?",
    answer:
      "Version 1.0.1 (package com.taylancetech.suffice) is currently submitted to the Google Play Store and in the internal/closed testing phase. While Play Store rollout completes, the source-available codebase, blueprints, and store documentation are accessible on GitHub.",
  },
  {
    question: "What mobile stack powers Suffice?",
    answer:
      "Suffice is built with Expo SDK 58, React Native 0.88, React 19, TypeScript 6, Expo Router, expo-sqlite, Reanimated 4, React Native SVG, expo-local-authentication, expo-notifications, and expo-print.",
  },
  {
    question: "Can I hire you to build an offline-first React Native or Expo mobile app?",
    answer:
      "Yes. Alongside Next.js web platforms, I design and engineer production cross-platform mobile applications with React Native, Expo, local SQLite persistence, biometric authentication, and Play Store / App Store release preparation.",
  },
] as const

export const metadata: Metadata = buildPageMetadata({
  title: sufficePageTitle,
  description: sufficePageDescription,
  canonicalPath: "/projects/suffice",
  keywords: sufficeSeoKeywords,
  openGraph: {
    title: "Suffice: Offline-First Expense Tracker (React Native) | Built by Tayyab",
    description: sufficePageDescription,
  },
  ogImage: {
    url: projectImageUrl(sufficeProject.image),
    alt: sufficeProject.imageAlt,
    width: 1280,
    height: 800,
    type: "image/jpeg",
  },
  twitter: {
    title: "Suffice Mobile App Case Study | Tayyab",
    description: sufficePageDescription,
  },
})

export default function SufficeProjectPage() {
  const breadcrumbJsonLd = buildPortfolioProjectBreadcrumbJsonLd(SITE_URL, sufficeProject)

  return (
    <>
      <JsonLd
        data={buildPortfolioProjectSoftwareApplicationJsonLd(sufficeProject, SITE_URL)}
      />
      {breadcrumbJsonLd ? <JsonLd data={breadcrumbJsonLd} /> : null}
      <JsonLd data={buildFaqJsonLd(sufficeFaq)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${SITE_URL}/projects/suffice#webpage`,
          name: sufficePageTitle,
          description: sufficePageDescription,
          url: `${SITE_URL}/projects/suffice`,
          isPartOf: {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: SITE_URL,
            name: "Tayyab | Full Stack Developer",
          },
          about: { "@id": `${SITE_URL}/projects/suffice` },
          mainEntity: { "@id": `${SITE_URL}/projects/suffice` },
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: projectImageUrl(sufficeProject.image),
            caption: sufficeProject.imageAlt,
          },
        }}
      />

      <article className="relative mx-auto max-w-4xl px-5 py-24 sm:px-6 lg:px-8">
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All projects
        </Link>

        <p className="text-xs font-semibold tracking-[0.2em] text-cyan-300/85 uppercase">
          Mobile product · Taylance Tech · v1.0.1 (Google Play Testing)
        </p>

        <h1 className="mt-3 text-[clamp(1.85rem,5vw,2.75rem)] font-bold tracking-tight text-white">
          Suffice: Private, Offline-First Expense Tracker
        </h1>

        <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg sm:leading-[1.85]">
          Know what is left, not just what is gone. I designed and engineered{" "}
          <strong className="font-semibold text-slate-200">Suffice</strong> as a calm,
          local-first personal finance app for Android, iOS, and web using{" "}
          <strong className="font-semibold text-slate-200">
            Expo SDK 58, React Native 0.88, TypeScript 6, and expo-sqlite
          </strong>
          . Zero sign-ups, zero bank logins, zero analytics SDKs, and zero cloud tracking.
        </p>

        <div className="relative isolate mt-8 aspect-[16/10] overflow-hidden rounded-2xl border-0 glass-rim bg-[#101218]">
          <OptimizedPicture
            src={sufficeProject.image}
            alt={sufficeProject.imageAlt}
            title={sufficeProject.imageTitle}
            fill
            priority
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </div>

        {/* 5-Screen Interface Showcase */}
        <section className="mt-12" aria-labelledby="suffice-screens-heading">
          <div className="mb-5">
            <h2 id="suffice-screens-heading" className="text-lg font-semibold text-white">
              Mobile interface showcase
            </h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Five core screens from the v1.0.1 release build submitted for Google Play testing.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {sufficeScreenshots.map((shot) => (
              <figure
                key={shot.src}
                className="relative isolate flex flex-col overflow-hidden rounded-2xl border-0 glass-rim bg-[rgba(8,12,26,0.78)] p-2"
              >
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-[#0B0C10]">
                  <OptimizedPicture
                    src={shot.src}
                    alt={shot.alt}
                    title={shot.label}
                    width={shot.width}
                    height={shot.height}
                    sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 180px"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 px-1 pb-1">
                  <p className="text-xs font-semibold text-white">{shot.label}</p>
                  <p className="mt-0.5 text-[0.7rem] leading-snug text-slate-400">
                    {shot.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Story */}
        <section className="mt-12" aria-labelledby="suffice-story-heading">
          <h2 id="suffice-story-heading" className="text-lg font-semibold text-white">
            Why I built Suffice
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            <p>
              Most expense trackers start by asking for your email, bank credentials, or cloud sync
              before giving you retrospective charts about last month. In practice, daily
              spending discipline comes down to one immediate question:{" "}
              <strong className="font-semibold text-slate-200">
                how much can I safely spend today?
              </strong>
            </p>
            <p>
              I built Suffice so you can open the app without an account, see one honest daily
              number backed by your remaining budget and upcoming recurring bills, and log a purchase
              in seconds while keeping 100% of your financial ledger on your own device.
            </p>
          </div>
        </section>

        {/* Engineering & Architecture */}
        <section className="mt-12" aria-labelledby="suffice-arch-heading">
          <h2 id="suffice-arch-heading" className="text-lg font-semibold text-white">
            Architecture &amp; engineering decisions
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

        {/* Highlights */}
        <section className="mt-10" aria-labelledby="suffice-highlights-heading">
          <h2 id="suffice-highlights-heading" className="text-lg font-semibold text-white">
            What I built
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            {highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-400/80"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Stack pills */}
        <section className="mt-10" aria-labelledby="suffice-stack-heading">
          <h2 id="suffice-stack-heading" className="text-lg font-semibold text-white">
            Stack
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Suffice technologies">
            {sufficeProject.tags.map((tag) => (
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

        {/* Technologies list */}
        <section className="mt-10" aria-labelledby="suffice-tech-heading">
          <h2 id="suffice-tech-heading" className="text-lg font-semibold text-white">
            Technologies &amp; native modules used
          </h2>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-400 sm:text-base">
            {techStack.map((tech) => (
              <li key={tech} className="flex gap-3">
                <span
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-violet-400/80"
                  aria-hidden="true"
                />
                {tech}
              </li>
            ))}
          </ul>
        </section>

        {/* Release status & privacy link */}
        <section
          className="relative isolate mt-10 rounded-2xl border-0 glass-rim bg-white/[0.02] p-5 sm:p-6"
          aria-labelledby="suffice-status-heading"
        >
          <h2 id="suffice-status-heading" className="text-base font-semibold text-white">
            Release status &amp; product privacy policy
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Suffice v1.0.1 (<code className="text-slate-200">com.taylancetech.suffice</code>) is
            submitted to the Google Play Store and currently in the internal/closed testing phase
            under Taylance Tech. Its dedicated app privacy policy is maintained separately from this
            portfolio&apos;s site privacy policy and hosted on Taylance Tech at{" "}
            <a
              href={SUFFICE_PRIVACY_POLICY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-200 underline decoration-white/25 underline-offset-4 transition-colors hover:text-cyan-300"
            >
              taylancetech.com/suffice/privacy
            </a>
            .
          </p>
        </section>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={SUFFICE_REPO}
            target="_blank"
            rel="noopener noreferrer"
            title="Inspect Suffice source code and release documentation on GitHub"
            className={cn(
              ctaPrimaryClassName,
              "text-[0.88rem] px-5 py-3 inline-flex items-center gap-2",
            )}
          >
            <RiGithubFill className="size-4.5" aria-hidden="true" />
            Source repository (GitHub)
          </a>

          <a
            href={SUFFICE_PRIVACY_POLICY_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="Read Suffice's standalone mobile app privacy policy"
            className={cn(
              ctaSecondaryClassName,
              "text-[0.88rem] px-5 py-3 inline-flex items-center gap-2",
            )}
          >
            <ShieldCheck className="size-4" aria-hidden="true" />
            App Privacy Policy
          </a>

          <CtaLink
            href="/contact?project=Mobile+App+%28React+Native+%2F+Expo%29"
            variant="secondary"
            title="Inquire about React Native or Expo mobile app development"
          >
            Discuss a Mobile App
            <ArrowRight className="size-4" aria-hidden="true" />
          </CtaLink>
        </div>

        <div className="mt-12">
          <FaqSection
            headingId="suffice-faq-heading"
            title="Suffice: Mobile Architecture FAQ"
            description="Details on offline storage, release status, and mobile app engineering."
            items={sufficeFaq}
          />
        </div>

        <div className="relative isolate mt-12 rounded-2xl border-0 glass-rim bg-gradient-to-br from-cyan-500/[0.07] via-slate-900/60 to-violet-500/[0.07] p-6">
          <h2 className="text-base font-semibold text-white sm:text-lg">
            Need a production React Native, Expo, or offline-first mobile app?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            I design and ship cross-platform Android, iOS, and web applications backed by local
            SQLite persistence, clean APIs, and store-ready release pipelines.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <CtaLink
              href="/contact?project=Mobile+App+%28React+Native+%2F+Expo%29"
              title="Scope a mobile app build with Tayyab"
            >
              Scope Your Mobile App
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
