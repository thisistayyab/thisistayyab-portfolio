import { ArrowLeft, ArrowRight, Code2, ExternalLink, Users } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import type { PortfolioProject } from "@/components/site/project-card"
import { CtaLink } from "@/components/site/cta-link"
import { FaqSection } from "@/components/site/faq-section"
import { GlassSurface } from "@/components/site/glass-surface"
import { HeaderGraphBackground } from "@/components/site/header-graph-background"
import { JsonLd } from "@/components/site/json-ld"
import { ProjectWarmup } from "@/components/site/project-warmup"
import { ProjectsShowcase } from "@/components/site/projects-showcase"
import { ctaSecondaryClassName, navGlassClassName } from "@/components/site/site-styles"
import { MotionSection, PageHeaderItem, PageHeaderStagger } from "@/components/motion/page-motion"
import { buildPageMetadata } from "@/lib/site-metadata"
import { auditblocProject, auditblocSeoKeywords } from "@/lib/data/auditbloc-project"
import { relayProject, relaySeoKeywords } from "@/lib/data/relay-project"
import { sufficeProject, sufficeSeoKeywords } from "@/lib/data/suffice-project"
import { taylanceCrmProject, taylanceCrmSeoKeywords } from "@/lib/data/taylance-crm-project"
import { tillqorinProject, tillqorinSeoKeywords } from "@/lib/data/tillqorin-project"
import { projectPortfolioUrl } from "@/lib/portfolio-project-json-ld"
import { projectImageUrl, SITE_URL } from "@/lib/site"
import { cn } from "@/lib/utils"

export const dynamic = "force-static"

const projectsPageIntro =
  "Explore production SaaS platforms, offline-first mobile apps, real-time web applications, and private client systems architected and built by Tayyab Aslam, a Full Stack & Mobile App Developer specializing in React, Next.js, React Native, Expo, TypeScript, Node.js, and PostgreSQL. Featured work includes Tillqorin POS, AuditBloc, Suffice, Taylance CRM, and Relay."

const projectsKeywords = [
  ...relaySeoKeywords,
  ...taylanceCrmSeoKeywords,
  ...sufficeSeoKeywords,
  "Tayyab web and mobile portfolio",
  "Tillqorin",
  "Tillqorin POS",
  "Suffice expense tracker",
  "React Native developer portfolio",
  "Expo mobile app portfolio",
  "React portfolio projects",
  "Next.js project examples",
  "Node.js full stack projects",
  "SaaS web application portfolio",
  "Supabase React projects",
  "Express.js API projects",
  "freelance full stack portfolio",
  "production web and mobile apps",
  "Taylance CRM",
  "CRM dashboard development",
  "REST API portfolio examples",
  "web application case studies",
] as const

const portfolioProjects: PortfolioProject[] = [
  tillqorinProject,
  auditblocProject,
  sufficeProject,
  taylanceCrmProject,
  relayProject,
  {
    id: 6,
    slug: "7opportunity",
    name: "7Opportunity",
    roleLabel: "Client delivery (NDA)",
    isClientWork: true,
    image: "/images/projects/tayyab-7opportunity-react-marketing-platform.webp",
    imageAlt: "7Opportunity client marketing and lead acquisition platform built by Tayyab",
    imageTitle: "7Opportunity marketing platform",
    link: "",
    description:
      "Private client engagement: engineered a high-converting growth and lead acquisition platform featuring interactive scroll-driven sections, lead capture workflows, and an Express.js + Supabase REST API backend. Optimized for Core Web Vitals (90+ Lighthouse scores) and mobile conversion. Delivered as white-label client work under NDA; full IP and internal production deployment belong to the client.",
    tags: [
      { label: "Client NDA", variant: "feature" },
      { label: "React", variant: "tech" },
      { label: "Express.js", variant: "tech" },
      { label: "Supabase", variant: "tech" },
      { label: "Lighthouse 90+", variant: "feature" },
    ],
    ctaLabel: "Private Client App",
    ctaDisabled: true,
    ctaDisabledReason: "Private client deployment under NDA, not publicly accessible.",
  },
  {
    id: 7,
    slug: "7options",
    name: "7Options",
    roleLabel: "Client delivery (NDA)",
    isClientWork: true,
    image: "/images/projects/7options.webp",
    imageAlt: "7Options subscription and billing management platform built by Tayyab",
    imageTitle: "7Options subscription platform",
    link: "",
    description:
      "Private client engagement: architected a full-stack subscription and account management SaaS platform with multi-tier billing plans, subscriber dashboards, payment webhooks, and role-based admin controls using React, Express.js, and Supabase. Delivered as white-label client work under NDA; full IP and internal production deployment belong to the client.",
    tags: [
      { label: "Client NDA", variant: "feature" },
      { label: "React", variant: "tech" },
      { label: "Express.js", variant: "tech" },
      { label: "Supabase", variant: "tech" },
      { label: "Subscriptions & Billing", variant: "feature" },
    ],
    ctaLabel: "Private Client App",
    ctaDisabled: true,
    ctaDisabledReason: "Private client deployment under NDA, not publicly accessible.",
  },
  {
    id: 8,
    slug: "7talenthub",
    name: "7TalentHub",
    roleLabel: "Client delivery (NDA)",
    isClientWork: true,
    image: "/images/projects/7talenthub.webp",
    imageAlt: "7TalentHub enterprise talent and HR CRM interface built by Tayyab",
    imageTitle: "7TalentHub CRM interface",
    link: "",
    description:
      "Private client engagement: built an internal enterprise HR and talent operations CRM for employee relations, candidate pipeline tracking, and team performance analytics using React, Node.js, and Supabase PostgreSQL. Delivered as white-label client work under NDA; full IP and internal production deployment belong to the client.",
    tags: [
      { label: "Client NDA", variant: "feature" },
      { label: "React", variant: "tech" },
      { label: "Node.js", variant: "tech" },
      { label: "Supabase", variant: "tech" },
      { label: "Enterprise CRM", variant: "feature" },
    ],
    ctaLabel: "Private Client App",
    ctaDisabled: true,
    ctaDisabledReason: "Private client deployment under NDA, not publicly accessible.",
  },
]

const projectsFaq = [
  {
    question: "What kind of projects are featured in this portfolio?",
    answer:
      "Every project listed here is a shipped web or mobile product or private client system, including multi-tenant SaaS platforms, retail POS software (Tillqorin POS), automated browser compliance scanners (AuditBloc), the offline-first React Native expense tracker Suffice (in Google Play testing), B2B CRM workspaces (Taylance CRM), and WebRTC real-time apps (Relay).",
  },
  {
    question: "What technologies do you use across web and mobile builds?",
    answer:
      "React 19, Next.js (App Router), React Native, Expo SDK, TypeScript, Tailwind CSS, Node.js, Express.js, FastAPI, PostgreSQL, Supabase (Auth & Row-Level Security), SQLite, Redis, Socket.IO, WebRTC, Playwright, and Docker.",
  },
  {
    question: "Can I test the live applications right now?",
    answer:
      "Yes. Web flagship products like Tillqorin POS (pos.taylancetech.com), AuditBloc (auditbloc.taylancetech.com), Taylance CRM (crm.taylancetech.com), and Relay (relay.thisistayyab.dev) are live in production, while Suffice (v1.0.1) is in Google Play testing with its full case study and source repository published on GitHub.",
  },
  {
    question: "How can engineers collaborate on KhabarDo?",
    answer:
      "KhabarDo (خبر دو) is a founder-led Taylance Tech civic alert platform currently transitioning from Phase 01 research & blueprints into Phase 02 service scaffolding. Backend (Python/FastAPI + PostGIS/H3), Mobile (React Native/Expo), and Frontend (Next.js/MapLibre) collaborators can reach out directly via the KhabarDo collaboration CTA on this page.",
  },
  {
    question: "Can you build a similar SaaS product, mobile app, POS, or CRM for my business?",
    answer:
      "Yes. I partner with startup founders, product teams, and businesses globally to take web and mobile applications from initial technical scope and database design through to production launch. Reach out via the contact page for a free project scope.",
  },
] as const

const PROJECTS_LIST_ID = `${SITE_URL}/projects#portfolio`

function buildProjectsItemListJsonLd(projects: PortfolioProject[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": PROJECTS_LIST_ID,
    name: "Tayyab Full Stack Web & Mobile Development Portfolio",
    description: projectsPageIntro,
    numberOfItems: projects.length,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareApplication",
        "@id": projectPortfolioUrl(SITE_URL, project),
        name: project.name,
        description: project.description,
        url: project.ctaDisabled
          ? projectPortfolioUrl(SITE_URL, project)
          : project.detailPath
            ? projectPortfolioUrl(SITE_URL, project)
            : project.link || projectPortfolioUrl(SITE_URL, project),
        image: {
          "@type": "ImageObject",
          url: projectImageUrl(project.image),
          contentUrl: projectImageUrl(project.image),
          name: project.imageTitle,
          caption: project.imageAlt,
          description: project.imageAlt,
        },
        applicationCategory: project.applicationCategory ?? "WebApplication",
        operatingSystem: project.operatingSystem ?? "Web Browser",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/about`,
          name: "Tayyab Aslam",
          url: `${SITE_URL}/about`,
          jobTitle: "Full Stack & Mobile App Developer",
        },
        ...(project.client
          ? {
              copyrightHolder: {
                "@type": "Organization",
                name: project.client,
              },
            }
          : project.isClientWork
            ? {
                maintainer: {
                  "@type": "Person",
                  "@id": `${SITE_URL}/about`,
                  name: "Tayyab",
                  url: `${SITE_URL}/about`,
                  jobTitle: "Full Stack Developer",
                },
              }
            : {}),
      },
    })),
  }
}

export const metadata: Metadata = buildPageMetadata({
  title: "Web & Mobile App Projects | React, Next.js & Expo Portfolio",
  description:
    "Full stack and mobile portfolio: Tillqorin POS, AuditBloc, Suffice mobile app, Relay, Taylance CRM, and production React, Next.js, and Node.js systems.",
  canonicalPath: "/projects",
  keywords: [...auditblocSeoKeywords, ...tillqorinSeoKeywords, ...projectsKeywords],
  openGraph: {
    title: "Web & Mobile Projects | Full Stack & Mobile Developer Tayyab",
    description:
      "Full stack and mobile portfolio featuring Tillqorin POS, AuditBloc, Suffice (React Native/Expo), Relay, Taylance CRM, and production apps.",
  },
  ogImage: {
    url: `${SITE_URL}/images/og.jpg`,
    alt: "Tayyab Aslam | Full Stack & Mobile Developer Portfolio",
    width: 1200,
    height: 630,
    type: "image/jpeg",
  },
  twitter: {
    title: "Web & Mobile App Projects | Tayyab",
    description:
      "Full stack and mobile portfolio: Tillqorin POS, AuditBloc, Suffice, Relay, Taylance CRM, and production React, Next.js, and Expo builds.",
  },
})

export default function ProjectsPage() {
  return (
    <>
      <ProjectWarmup />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
          ],
        }}
      />
      <JsonLd data={buildProjectsItemListJsonLd(portfolioProjects)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${SITE_URL}/projects`,
          name: "Tayyab Web Development Projects",
          description: projectsPageIntro,
          url: `${SITE_URL}/projects`,
          isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: "Tayyab | Full Stack Developer" },
          about: {
            "@type": "Person",
            "@id": `${SITE_URL}/about`,
            name: "Tayyab Aslam",
            jobTitle: "Full Stack & Mobile App Developer",
            url: `${SITE_URL}/about`,
          },
          mainEntity: { "@id": PROJECTS_LIST_ID },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: projectsFaq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }}
      />

      <article className="relative z-[5]" itemScope itemType="https://schema.org/CollectionPage">
        <header className="relative isolate overflow-hidden pt-[88px]">
          <HeaderGraphBackground />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#020106]/90" />

          <div className="relative z-[2] mx-auto max-w-[1200px] px-5 pb-12 sm:px-6 lg:px-4">
            <div className="mb-10 pt-6">
              <Link
                href="/"
                className="inline-flex items-center text-sm text-slate-400 transition-all duration-300 hover:pl-2 hover:text-white"
              >
                <ArrowLeft className="mr-2 size-4" aria-hidden="true" />
                Back to home
              </Link>
            </div>

            <PageHeaderStagger className="mx-auto max-w-3xl text-center">
              <PageHeaderItem>
                <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-blue-300/80 uppercase">
                  Portfolio
                </p>
              </PageHeaderItem>
              <PageHeaderItem>
                <h1 className="text-[clamp(2rem,5.5vw,3.25rem)] leading-[1.08] font-bold tracking-tight text-white">
                  Web &amp; mobile engineering projects
                </h1>
              </PageHeaderItem>
              <PageHeaderItem>
                <div className="mx-auto mt-6 mb-6 h-px w-12 bg-white/15" aria-hidden="true" />
                <p className="text-base leading-relaxed text-slate-400 sm:text-lg sm:leading-[1.8]">
                  {projectsPageIntro}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-500">
                  React · Next.js · React Native · Expo · Node.js · TypeScript · PostgreSQL ·
                  SQLite · Supabase · REST APIs · SaaS · Real-time apps
                </p>
              </PageHeaderItem>
            </PageHeaderStagger>
          </div>
        </header>

        <MotionSection
          className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-6 lg:px-4"
          aria-labelledby="projects-grid-heading"
        >
          <h2 id="projects-grid-heading" className="sr-only">
            All portfolio projects by Tayyab
          </h2>
          <ProjectsShowcase
            projects={portfolioProjects}
            listLabel="Full stack web and mobile development portfolio projects"
          />
        </MotionSection>

        <MotionSection
          className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-6 lg:px-4"
          aria-labelledby="khabardo-collab-heading"
        >
          <div id="khabardo" className="scroll-mt-28">
            <GlassSurface
              rim="blue"
              className={cn(navGlassClassName, "rounded-2xl p-6 sm:p-8")}
            >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-3xl">
                <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-cyan-300 uppercase">
                  <Users className="size-4 text-cyan-300" aria-hidden="true" />
                  Active R&amp;D · Phase 02 Foundation · Founder-led under Taylance Tech
                </p>
                <h2
                  id="khabardo-collab-heading"
                  className="text-xl font-bold tracking-tight text-white sm:text-2xl"
                >
                  Currently Building &amp; Open to Collaborators: KhabarDo (خبر دو)
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300/90 sm:text-base">
                  <strong className="font-semibold text-white">KhabarDo</strong> is a verified
                  hyperlocal civic alert and neighborhood network designed around a hybrid{" "}
                  <strong className="font-semibold text-slate-100">
                    H3 hexagonal + Ward Polygon
                  </strong>{" "}
                  geo engine, a strict two-lane signal split (<code className="text-cyan-200">P0–P2</code>{" "}
                  unmuted Alerts Inbox vs. calm <code className="text-cyan-200">P3–P4</code> Nearby Feed),
                  a <code className="text-cyan-200">&gt;= 3</code> neighbor verification quorum against rumors,
                  a one-tap WhatsApp Bridge (<code className="text-cyan-200">/a/[alertId]</code> share cards),
                  and multi-place family care (Home, Work, Live, and Followed Wards). Phase 01 research,
                  system blueprints, and pilot Lahore Ward GeoJSON fixtures are complete, and Phase 02
                  service scaffolding is actively underway.
                </p>

                <ul
                  className="mt-4 flex flex-wrap gap-2"
                  aria-label="KhabarDo core architecture stack"
                >
                  {[
                    "FastAPI",
                    "PostgreSQL / PostGIS + H3",
                    "React Native (Expo)",
                    "Next.js",
                    "NATS JetStream",
                    "Redis",
                  ].map((tech) => (
                    <li key={tech}>
                      <span className="relative isolate inline-flex rounded-full border-0 glass-rim glass-rim-tag bg-cyan-500/[0.06] px-2.5 py-1 text-[0.7rem] font-semibold tracking-wide text-cyan-200 uppercase">
                        {tech}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <h3 className="text-xs font-semibold tracking-[0.16em] text-slate-300 uppercase">
                    Collaborators we&apos;re looking for
                  </h3>
                  <ul className="mt-3 grid grid-cols-1 gap-2.5 text-xs leading-relaxed text-slate-300 sm:grid-cols-3 sm:text-sm">
                    <li className="relative isolate rounded-xl border-0 glass-rim bg-white/[0.02] p-3">
                      <strong className="block font-semibold text-white">
                        Backend &amp; Geospatial Engineer
                      </strong>
                      <span className="mt-1 block text-slate-400">
                        Python 3.12, FastAPI, Async SQLAlchemy, PostGIS &amp; H3 indexing
                      </span>
                    </li>
                    <li className="relative isolate rounded-xl border-0 glass-rim bg-white/[0.02] p-3">
                      <strong className="block font-semibold text-white">Mobile Engineer</strong>
                      <span className="mt-1 block text-slate-400">
                        React Native (Expo), Expo Router, offline SQLite, MapLibre &amp; Urdu RTL UI
                      </span>
                    </li>
                    <li className="relative isolate rounded-xl border-0 glass-rim bg-white/[0.02] p-3">
                      <strong className="block font-semibold text-white">
                        Frontend &amp; Product Collaborator
                      </strong>
                      <span className="mt-1 block text-slate-400">
                        Next.js App Router, MapLibre GL JS &amp; high-signal civic alert UX
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end">
                <CtaLink
                  href="/contact?project=KhabarDo+Collaboration"
                  title="Reach out to collaborate on the KhabarDo build"
                >
                  Collaborate / Join the Build
                  <ArrowRight className="size-4" aria-hidden="true" />
                </CtaLink>
                <p className="max-w-xs text-xs leading-relaxed text-slate-400 lg:text-right">
                  Founder-led Taylance Tech build expanding its early engineering team for Phase 02+
                  implementation.
                </p>
              </div>
            </div>
          </GlassSurface>
          </div>
        </MotionSection>

        <MotionSection
          className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-6 lg:px-4"
          aria-labelledby="engineering-depth-heading"
        >
          <GlassSurface
            rim="violet"
            className={cn(
              navGlassClassName,
              "flex flex-col justify-between gap-6 rounded-2xl p-6 sm:p-8 lg:flex-row lg:items-center",
            )}
          >
            <div className="max-w-2xl">
              <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-violet-300 uppercase">
                <Code2 className="size-4 text-cyan-300" aria-hidden="true" />
                Algorithmic &amp; Systems Foundation
              </p>
              <h2
                id="engineering-depth-heading"
                className="text-xl font-bold tracking-tight text-white sm:text-2xl"
              >
                1,150+ LeetCode Challenges Solved in C++, Applied to Production Architecture
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300/90 sm:text-base">
                Every SaaS platform, database schema, and real-time API above is backed by rigorous
                data structures and algorithmic problem-solving, ensuring low-latency queries,
                predictable memory usage, and clean edge-case handling in production.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <CtaLink
                href="/contact"
                title="Request a free technical scope for your web application"
              >
                Start a Similar Project
                <ArrowRight className="size-4" aria-hidden="true" />
              </CtaLink>
              <a
                href="https://leetcode.com/u/thisistayyab/"
                target="_blank"
                rel="noopener noreferrer"
                title="View Tayyab's verified LeetCode profile (1,150+ problems solved)"
                className={cn(ctaSecondaryClassName, "inline-flex items-center gap-2 text-sm px-5 py-3")}
              >
                LeetCode Profile
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            </div>
          </GlassSurface>
        </MotionSection>

        <MotionSection>
        <FaqSection
          className="mx-auto max-w-[1200px] px-5 pb-24 sm:px-6 lg:px-4"
          headingId="projects-faq-heading"
          description="Quick answers about this portfolio."
          items={projectsFaq}
          footerLead="Want to know more about how I work?"
          ctas={[
            {
              label: "About Tayyab",
              href: "/about",
              title: "Read Tayyab's full stack developer background and story",
            },
            {
              label: "Get in touch",
              href: "/contact",
              variant: "secondary",
              title: "Contact Tayyab for freelance or contract web development",
            },
          ]}
        />
        </MotionSection>
      </article>
    </>
  )
}
