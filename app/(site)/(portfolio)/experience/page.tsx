import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import {
  buildExperienceItemListJsonLd,
  buildExperienceWebPageJsonLd,
  ExperienceRoadmap,
  type CareerMilestone,
} from "@/components/site/experience-roadmap"
import { buildFaqJsonLd } from "@/components/site/faq-json-ld"
import { FaqSection } from "@/components/site/faq-section"
import { HeaderGraphBackground } from "@/components/site/header-graph-background"
import { JsonLd } from "@/components/site/json-ld"
import { experienceCardClassName, skillCardClassName } from "@/components/site/site-styles"
import { MotionSection, PageHeaderItem, PageHeaderStagger } from "@/components/motion/page-motion"
import { buildPageMetadata } from "@/lib/site-metadata"
import { SITE_URL } from "@/lib/site"
import { cn } from "@/lib/utils"

export const dynamic = "force-static"

/** Full career roadmap, exported for home preview (single source of truth). */
export const careerRoadmapMilestones: CareerMilestone[] = [
  {
    id: "freelance-fullstack",
    slug: "freelance-fullstack",
    kind: "freelance",
    phase: "Founder-led product & freelance work",
    roadmapYear: "2026",
    roleTitle: "Full Stack & Mobile Developer",
    organization: "Founder, Taylance Tech · Freelance & Contract",
    organizationUrl: "https://taylancetech.com",
    periodLabel: "Jan 2026 - Present",
    startDate: "2026-01-01",
    isCurrent: true,
    platformLabel: "Global clients · Web & Mobile product studio",
    summary:
      "Full stack web and mobile delivery across SaaS, React Native apps, and AI products, shipping Tillqorin POS, AuditBloc, Taylance CRM, and Suffice (Google Play testing) while building KhabarDo.",
    description:
      "I lead engineering at Taylance Tech alongside direct freelance and contract engagements, shipping React, Next.js, Node.js, and FastAPI web systems as well as offline-first React Native / Expo mobile applications like Suffice and R&D builds like KhabarDo.",
    responsibilities: [
      "Product planning, architecture, and full-cycle delivery.",
      "React, Next.js, React Native / Expo, and Node.js / FastAPI builds.",
      "SEO, Core Web Vitals, accessibility, and store/cloud releases.",
    ],
    outcomes: [
      "Launched Tillqorin POS, AuditBloc, and Taylance CRM; submitted Suffice v1.0.1 to Google Play testing.",
      "Advancing KhabarDo from Phase 01 geo research into Phase 02 engineering.",
    ],
    skills: [
      "Next.js",
      "React",
      "React Native",
      "Expo",
      "Node.js",
      "SaaS",
      "Product delivery",
    ],
    rim: "violet",
    icon: "rocket",
  },
  {
    id: "upwork",
    slug: "upwork",
    kind: "freelance",
    phase: "Freelance growth",
    roadmapYear: "2025",
    roleTitle: "Full Stack Developer",
    organization: "Upwork",
    periodLabel: "Dec 2025 - Present",
    startDate: "2025-12-09",
    isCurrent: true,
    platformLabel: "Hourly contracts · International clients",
    summary:
      "Hourly full-stack developer for international clients on Upwork.",
    description:
      "I build production web apps on Upwork: React front ends, Node.js APIs, databases, and performance fixes. Client contracts are listed separately on this roadmap.",
    responsibilities: [
      "Scope work and ship on schedule.",
      "Build React UIs and Node.js APIs.",
      "Improve speed, stability, and deployments.",
    ],
    outcomes: [
      "Shipped multiple live products for clients.",
      "Strong feedback for clear communication and delivery.",
    ],
    skills: ["React", "Node.js", "MERN", "REST APIs", "PostgreSQL", "Performance"],
    rim: "blue",
    icon: "briefcase",
  },
  {
    id: "upwork-order-ai-llc",
    slug: "order-ai-llc-upwork",
    kind: "client",
    phase: "Upwork · Client contract",
    roadmapYear: "2025",
    roleTitle: "Full Stack Developer",
    organization: "Order AI LLC",
    viaPlatform: "Upwork",
    periodLabel: "2025 - Present · Via Upwork",
    startDate: "2025-06-01",
    isCurrent: true,
    platformLabel: "Confidential client · Hospitality ordering tech",
    summary:
      "Ongoing Upwork contract. I am the developer; the product belongs to the client.",
    description:
      "Full-stack work for Order AI LLC through Upwork. The product is confidential, so it is not listed in my public projects, only this experience entry.",
    responsibilities: [
      "React and TypeScript front-end development.",
      "APIs, data layers, and backend integrations.",
      "Delivery under NDA and client IP terms.",
    ],
    outcomes: [
      "Active production features in progress.",
      "Work credited here without public links or screenshots.",
    ],
    skills: ["React", "TypeScript", "Supabase", "REST APIs", "Upwork contract", "Confidential"],
    rim: "blue",
    icon: "briefcase",
  },
  {
    id: "fiverr",
    slug: "fiverr",
    kind: "freelance",
    phase: "Freelance foundation",
    roadmapYear: "2024",
    roleTitle: "Freelance Full Stack Developer",
    organization: "Independent, client & agency contracts",
    periodLabel: "Oct 2024 - Present",
    startDate: "2024-10-01",
    isCurrent: true,
    platformLabel: "Project-based delivery",
    summary:
      "First paid client work, building and shipping complete web apps end to end.",
    description:
      "I took briefs from agencies and direct clients, built the React front end and Node.js API, deployed, and supported after launch.",
    responsibilities: [
      "Build features from briefs or wireframes.",
      "Add auth, payments, and integrations when needed.",
      "Deploy and support after launch.",
    ],
    outcomes: [
      "First paid full stack delivery, shipped end to end.",
      "Client work since then has come through agency contracts and referrals.",
    ],
    skills: ["HTML5", "CSS3", "React", "Express.js", "MongoDB", "REST APIs"],
    rim: "purple",
    icon: "briefcase",
  },
  {
    id: "vision-2023",
    slug: "vision-2023",
    kind: "vision",
    phase: "Origin",
    roadmapYear: "2023",
    roleTitle: "Full stack foundation",
    organization: "From first commit to client delivery",
    periodLabel: "Since 2023",
    startDate: "2023-01-01",
    isCurrent: false,
    platformLabel: "Learning & first clients",
    summary:
      "Built the React and Node.js foundation that powers every project I ship today.",
    description:
      "I focused on React, Node.js, and freelance delivery, and on the goal of shipping my own full stack products.",
    outcomes: [
      "First freelance clients in 2023.",
      "Three years of client work before moving into full-time freelance and product delivery.",
    ],
    skills: ["React", "Node.js", "Problem solving", "Freelance discipline", "Product thinking"],
    rim: "violet",
    icon: "compass",
  },
]

const experiencePageIntro =
  "Tayyab Aslam's career as a full stack and mobile app developer, founder of Taylance Tech, freelance and contract delivery for global clients, and shipped products including Tillqorin POS, Suffice, AuditBloc, and Taylance CRM."

const experienceMetaDescription =
  "Tayyab's full stack & mobile developer timeline: Taylance Tech, freelance & Upwork contracts, Order AI LLC, Tillqorin POS, Suffice mobile app, and AuditBloc."

const experienceKeywords = [
  "Tayyab full stack developer experience",
  "React Native mobile developer roadmap",
  "Taylance Tech founder",
  "React developer career history",
  "Node.js freelance developer roadmap",
  "freelance full stack developer",
  "Upwork full stack developer",
  "agency contract developer experience",
  "software engineer career timeline",
  "MERN stack developer work history",
  "remote full stack developer",
  "Upwork contract developer",
  "confidential client development",
] as const

const experienceFaq = [
  {
    question: "What do you do today?",
    answer:
      "I work as a Full Stack & Mobile App Developer and Founder of Taylance Tech, shipping web and mobile products like Tillqorin POS, AuditBloc, Taylance CRM, and Suffice (offline-first React Native app in Google Play testing), building KhabarDo, and taking freelance/contract engagements.",
  },
  {
    question: "When did you start working as a full stack developer?",
    answer:
      "I started building full stack applications in 2023 and delivered client work through agency contracts before expanding into founder-led web and mobile product development in 2026.",
  },
  {
    question: "Why is Order AI LLC not in Projects?",
    answer:
      "It is confidential Upwork client work. I list my role here only, not the product, links, or screenshots.",
  },
  {
    question: "What is your main tech stack?",
    answer:
      "React, Next.js, React Native, Expo, TypeScript, Node.js, FastAPI, PostgreSQL, SQLite, MongoDB, and Supabase.",
  },
  {
    question: "Do you work with clients remotely?",
    answer:
      "Yes. I work with clients worldwide through agency contracts and direct engagements.",
  },
] as const

export const metadata: Metadata = buildPageMetadata({
  title: "Experience | Full Stack Developer Career Roadmap | Tayyab",
  description: experienceMetaDescription,
  canonicalPath: "/experience",
  keywords: experienceKeywords,
  openGraph: {
    title: "Full Stack Developer Experience & Career Roadmap | Tayyab",
    description: experienceMetaDescription,
  },
  twitter: {
    title: "Career Roadmap | Tayyab | React & Node.js Full Stack Developer",
    description: experienceMetaDescription,
  },
})

export default function ExperiencePage() {
  const pageTitle = "Tayyab Full Stack Developer Experience & Career Roadmap"
  const chronologicalMilestones = [...careerRoadmapMilestones].reverse()

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Experience", item: `${SITE_URL}/experience` },
          ],
        }}
      />
      <JsonLd data={buildExperienceItemListJsonLd(careerRoadmapMilestones, SITE_URL, "/experience")} />
      <JsonLd data={buildExperienceWebPageJsonLd(SITE_URL, pageTitle, experiencePageIntro)} />
      <JsonLd data={buildFaqJsonLd(experienceFaq)} />

      <article itemScope itemType="https://schema.org/WebPage">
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
                <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-violet-300/80 uppercase">
                  Career roadmap
                </p>
              </PageHeaderItem>
              <PageHeaderItem>
                <h1
                  className="text-[clamp(2rem,5.5vw,3.25rem)] leading-[1.1] font-bold tracking-tight text-white"
                  itemProp="name"
                >
                  Full stack developer{" "}
                  <span className="text-glass-gradient">
                    experience timeline
                  </span>
                </h1>
              </PageHeaderItem>
              <PageHeaderItem>
                <p
                  className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg sm:leading-[1.85]"
                  itemProp="description"
                >
                  {experiencePageIntro}
                </p>
              </PageHeaderItem>
            </PageHeaderStagger>
          </div>
        </header>

        <section
          className="relative mx-auto w-full max-w-[1200px] px-5 pb-12 sm:px-6 lg:px-4"
          aria-labelledby="roadmap-heading"
        >
          <div className={cn(experienceCardClassName("blue"), "mb-12 p-6 sm:p-8")}>
            <h2 id="roadmap-heading" className="sr-only">
              Professional experience roadmap
            </h2>
            <p className="text-sm leading-relaxed text-slate-400 sm:text-base sm:leading-[1.8]">
              Chronological progression from where it started in 2023 through freelance and client
              contracts up to current full stack and mobile product work.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Career summary stats">
              {[
                { value: "3+", label: "Years shipping" },
                { value: "15+", label: "Projects shipped" },
                { value: "2023", label: "First client work" },
                { value: "Remote", label: "Global delivery" },
              ].map(({ value, label }, index) => (
                <li
                  key={label}
                  className={cn(skillCardClassName(index), "px-3 py-3 text-center")}
                >
                  <p className="text-lg font-bold text-white">{value}</p>
                  <p className="mt-0.5 text-[0.65rem] text-slate-500 uppercase tracking-wide">{label}</p>
                </li>
              ))}
            </ul>
          </div>

          <div id="roadmap" className="scroll-mt-28">
            <ExperienceRoadmap
              milestones={chronologicalMilestones}
              listLabel="Career roadmap, 2023 to present"
            />
          </div>
        </section>

        <MotionSection className="mx-auto max-w-[1200px] px-5 pb-24 sm:px-6 lg:px-4">
          <FaqSection
            headingId="experience-faq-heading"
            description="Quick answers about my roles, work, and client projects."
            items={experienceFaq}
            footerLead="See public project examples"
            ctas={[
              {
                label: "View all projects",
                href: "/projects",
                title: "Browse Tayyab's full stack web development project portfolio",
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
