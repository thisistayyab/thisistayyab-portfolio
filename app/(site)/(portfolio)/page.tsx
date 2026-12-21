import {
  ArrowRight,
  Briefcase,
  CirclePlay,
  Code2,
  Database,
  Download,
  Globe,
  Link2,
  Rocket,
  Smartphone,
  Star,
  Trophy,
  type LucideIcon,
} from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import type { ComponentType } from "react"
import { SiNextdotjs, SiNodedotjs, SiReact } from "react-icons/si"
import { CtaLink } from "@/components/site/cta-link"
import { OptimizedPicture } from "@/components/site/optimized-picture"
import { HeaderGraphBackground } from "@/components/site/header-graph-background"
import { JsonLd } from "@/components/site/json-ld"
import type { PortfolioProject } from "@/components/site/project-card"
import {
  buildExperienceItemListJsonLd,
  ExperienceHomePreview,
} from "@/components/site/experience-roadmap"
import { ProjectsShowcase } from "@/components/site/projects-showcase"
import { buildServicesItemListJsonLd } from "@/components/site/services-json-ld"
import { BlogHomePreview } from "@/components/blog/blog-home-preview"
import { ContactHomePreview } from "@/components/site/contact-home-preview"
import { FaqSection } from "@/components/site/faq-section"
import { buildFaqJsonLd } from "@/components/site/faq-json-ld"
import { getFeaturedPosts } from "@/lib/blog/queries"
import { ServicesHomePreview } from "@/components/site/services-home-preview"
import { TechStackSection } from "@/components/site/tech-stack-section"
import { buildTestimonialsItemListJsonLd } from "@/components/site/testimonials-json-ld"
import { TestimonialsSection } from "@/components/site/testimonials-section"
import { careerRoadmapMilestones } from "@/app/(site)/(portfolio)/experience/page"
import { portfolioServices } from "@/app/(site)/(portfolio)/services/page"
import { clientTestimonials } from "@/lib/data/testimonials"
import {
  glassBadgeClassName,
  type GlassRim,
  heroCodeCardClassName,
  heroTagClassName,
  heroTagRimToneClassNames,
  type HeroTagRimTone,
  statIconClassName,
  statsBarClassName,
  statusBadgeClassName,
} from "@/components/site/site-styles"
import { buildPageMetadata } from "@/lib/site-metadata"
import { auditblocProject } from "@/lib/data/auditbloc-project"
import { sufficeProject } from "@/lib/data/suffice-project"
import { tillqorinProject } from "@/lib/data/tillqorin-project"
import { projectPortfolioUrl } from "@/lib/portfolio-project-json-ld"
import { buildPersonJsonLd } from "@/lib/person-json-ld"
import { ProjectWarmup } from "@/components/site/project-warmup"
import {
  FEATURED_OG_ALT,
  featuredOgImageUrl,
  homeMetadata,
  PROFILE_IMAGE,
  projectImageUrl,
  SITE_BRAND,
  SITE_URL,
} from "@/lib/site"
import { personId } from "@/lib/json-ld-ids"
import { cn } from "@/lib/utils"
import { FadeIn } from "@/components/motion/fade-in"
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger-reveal"
import { ParallaxScroll } from "@/components/motion/parallax-scroll"
import { HeroStagger, HeroItem, HeroImageReveal, WordPullUp } from "@/components/motion/hero-reveal"

export const dynamic = "force-static"

export const metadata: Metadata = buildPageMetadata({
  title: homeMetadata.title,
  description: homeMetadata.description,
  canonicalPath: "/",
  keywords: homeMetadata.keywords,
  openGraph: {
    title: homeMetadata.title,
    description: homeMetadata.description,
    type: "website",
  },
})

const homeTestimonialsIntro =
  "Client feedback from freelance and contract full stack web development work delivered by Tayyab."

const homeServicesIntro =
  "Full stack web and mobile app development services by Tayyab: SaaS product development, React Native / Expo mobile apps, custom web applications, Node.js REST APIs, AI automation, PostgreSQL architecture, cloud deployment, and technical SEO."

type HeroTagItem = {
  label: string
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>
  iconClassName: string
  rimTone: HeroTagRimTone
}

const heroTags: readonly HeroTagItem[] = [
  {
    label: "React Developer",
    icon: SiReact,
    iconClassName:
      "size-[0.92rem] shrink-0 text-[#38D6FF] drop-shadow-[0_0_6px_rgba(56,214,255,0.55)]",
    rimTone: "cyan-left",
  },
  {
    label: "Next.js",
    icon: SiNextdotjs,
    iconClassName: "size-[0.9rem] shrink-0 text-white/95",
    rimTone: "cyan-right",
  },
  {
    label: "Node.js",
    icon: SiNodedotjs,
    iconClassName:
      "size-[0.92rem] shrink-0 text-[#45E07A] drop-shadow-[0_0_6px_rgba(69,224,122,0.5)]",
    rimTone: "violet-quiet",
  },
  {
    label: "Full Stack for Hire",
    icon: Briefcase,
    iconClassName: "size-[0.85rem] shrink-0 text-purple-300 fill-purple-400/30",
    rimTone: "violet-left",
  },
  {
    label: "REST API",
    icon: Link2,
    iconClassName: "size-[0.88rem] shrink-0 -rotate-45 text-slate-100",
    rimTone: "violet-left",
  },
  {
    label: "PostgreSQL",
    icon: Database,
    iconClassName: "size-[0.85rem] shrink-0 text-purple-300 fill-purple-400/25",
    rimTone: "violet-quiet",
  },
  {
    label: "React Native / Expo",
    icon: Smartphone,
    iconClassName: "size-[0.88rem] shrink-0 text-sky-300",
    rimTone: "violet-diag",
  },
  {
    label: "LeetCode 1150+",
    icon: Trophy,
    iconClassName:
      "size-[0.85rem] shrink-0 text-amber-400 fill-amber-400/75 drop-shadow-[0_0_6px_rgba(250,204,21,0.45)]",
    rimTone: "cyan-right",
  },
]

const homeFeaturedProjects: PortfolioProject[] = [
  tillqorinProject,
  sufficeProject,
  auditblocProject,
]

const homeFaq = [
  {
    question: "Who is Tayyab and what is his current role?",
    answer:
      "Tayyab Aslam works as a Full Stack & Mobile App Developer and Founder of Taylance Tech with 3+ years of production experience specializing in React, Next.js (App Router), React Native, Expo, TypeScript, Node.js, Express, FastAPI, PostgreSQL, and SQLite. He builds production SaaS platforms, offline-first mobile apps, AI applications, and REST APIs for global startups and businesses.",
  },
  {
    question: "What are Tayyab's featured production projects?",
    answer:
      "Tayyab's flagship work includes Tillqorin POS (a retail commerce OS at pos.taylancetech.com), Suffice (an offline-first React Native & SQLite expense tracker in Google Play testing), AuditBloc (an automated web accessibility WCAG and compliance scanner at auditbloc.taylancetech.com), Taylance CRM (at crm.taylancetech.com), and Relay (a privacy-first WebRTC P2P file transfer app at relay.thisistayyab.dev).",
  },
  {
    question: "Is Tayyab available for freelance, contract, or mobile app projects?",
    answer:
      "Yes. Tayyab is available for freelance web and mobile software projects, contract engineering, and technical consulting worldwide through direct 1-on-1 engagements and founder-led delivery at Taylance Tech (taylancetech.com).",
  },
  {
    question: "What is Tayyab's background in Data Structures and Algorithms?",
    answer:
      "Tayyab has solved over 1,150+ problems on LeetCode using C++, demonstrating deep expertise in algorithmic design, time/space complexity optimization, and scalable computational problem-solving.",
  },
  {
    question: "How does Tayyab approach web performance, SEO, and accessibility?",
    answer:
      "Every application is built following strict web performance and Core Web Vitals standards, responsive mobile-first layouts with Tailwind CSS, Schema.org JSON-LD structured data, WCAG accessibility compliance, and optimized static asset delivery with modern image formats (AVIF/WebP).",
  },
  {
    question: "How can I hire Tayyab or discuss a project?",
    answer:
      "You can get in touch directly via the contact form on this site at https://thisistayyab.dev/contact, connect on LinkedIn at https://www.linkedin.com/in/thisistayyab/, or email thisistayyab@outlook.com for a free project scope.",
  },
] as const

const heroStats: {
  icon: LucideIcon
  value: string
  label: string
  tone: GlassRim
}[] = [
  { icon: Star, value: "3+", label: "Years Experience", tone: "violet" },
  { icon: Rocket, value: "15+", label: "Projects Completed", tone: "purple" },
  { icon: Code2, value: "1150+", label: "Problems Solved", tone: "blue" },
  { icon: Globe, value: "5+", label: "Live Products", tone: "purple" },
]

export default function HomePage() {
  const featuredBlogPosts = getFeaturedPosts(3)
  return (
    <>
      <ProjectWarmup />
      <JsonLd data={buildPersonJsonLd(SITE_URL)} />
      <JsonLd data={buildExperienceItemListJsonLd(careerRoadmapMilestones, SITE_URL, "/")} />

      {clientTestimonials.length > 0 && (
        <JsonLd
          data={buildTestimonialsItemListJsonLd(
            clientTestimonials,
            SITE_URL,
            "/",
            homeTestimonialsIntro,
          )}
        />
      )}

      <JsonLd
        data={buildServicesItemListJsonLd(
          portfolioServices,
          SITE_URL,
          "/",
          homeServicesIntro,
        )}
      />

      <JsonLd data={buildFaqJsonLd(homeFaq)} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${SITE_URL}/#webpage`,
          name: homeMetadata.title,
          description: homeMetadata.description,
          url: `${SITE_URL}/`,
          isPartOf: {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            name: SITE_BRAND,
            url: `${SITE_URL}/`,
          },
          about: {
            "@type": "Person",
            "@id": personId(SITE_URL),
            name: "Tayyab Aslam",
            jobTitle: "Full Stack & Mobile App Developer",
            url: `${SITE_URL}/`,
          },
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: featuredOgImageUrl(),
            caption: FEATURED_OG_ALT,
          },
        }}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Featured Web & Mobile Development Projects by Tayyab",
          itemListElement: homeFeaturedProjects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "SoftwareApplication",
              "@id": projectPortfolioUrl(SITE_URL, project),
              name: project.name,
              description: project.description,
              url: project.detailPath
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
            },
          })),
        }}
      />

      <header
        className="relative isolate bg-transparent pt-[88px]"
      >
        <HeaderGraphBackground />

        <div
          className="relative z-[1] mx-auto flex min-h-[calc(100dvh-108px)] w-full min-w-0 max-w-[1200px] flex-col gap-8 px-4 pb-10 sm:px-6 lg:px-8"
          id="home"
        >
          <div className="grid min-w-0 flex-1 grid-cols-1 items-center gap-10 pt-6 max-lg:justify-items-stretch lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-4 lg:pt-8">
            <HeroStagger className="relative z-[2] w-full min-w-0 max-w-full text-left max-lg:flex max-lg:flex-col max-lg:items-stretch max-lg:text-center">
              <p className="sr-only text-[0.72rem] font-semibold tracking-[0.22em] text-slate-400/85 uppercase">
                Crafting Digital Excellence
              </p>

              <HeroItem>
                <div
                  className={cn(
                    glassBadgeClassName,
                    "mb-7 inline-flex w-fit max-w-full items-center gap-2.5 max-lg:mx-auto",
                  )}
                >
                <span
                  className="inline-flex drop-shadow-[0_0_10px_rgba(255,212,92,0.65)]"
                  aria-hidden="true"
                >
                  👋
                </span>
                <span className="text-[0.88rem] font-medium text-white/95">
                  Hi, I&apos;m Tayyab
                </span>
                </div>
              </HeroItem>

              <HeroItem>
                <h1 className="mb-6 w-full max-w-full text-[clamp(2.25rem,7.5vw,4.75rem)] leading-[1.02] font-extrabold tracking-tight sm:text-[clamp(2.75rem,7.5vw,4.75rem)] sm:leading-[0.98] lg:tracking-[-0.03em]">
                  <WordPullUp text="Full Stack" className="block text-white" />{" "}
                  <span className="inline-block pb-[0.04em] text-glass-gradient">
                    Developer
                  </span>
                </h1>
              </HeroItem>
              <p className="sr-only">
                Tayyab Aslam, full stack and mobile app developer for hire. React, Next.js,
                React Native, Expo, Node.js, PostgreSQL, SQLite, and REST APIs.
              </p>

              <HeroItem>
                <p className="relative mb-5 w-full max-w-[620px] text-[clamp(1rem,2.2vw,1.125rem)] leading-[1.65] text-slate-200/95 max-lg:mx-auto lg:pl-4">
                  <span
                    className="hidden lg:block absolute top-1 bottom-1 left-0 w-[3px] rounded-full bg-[linear-gradient(180deg,#24C8FF_0%,#4B8AF8_55%,#8B5CF6_100%)] shadow-[0_0_12px_rgba(56,189,248,0.45)]"
                    aria-hidden="true"
                  />
                  I design and build{" "}
                  <strong className="font-semibold text-[#28EBFF]">
                    fast, scalable web &amp; mobile applications
                  </strong>{" "}
                  that rank, perform, and convert, from pixel-perfect React and React Native
                  interfaces to production-grade Node.js backends.
                </p>
              </HeroItem>

              <HeroItem>
                <p
                  className="mb-6 w-full max-w-[620px] text-[0.92rem] leading-[1.75] text-slate-300/82 max-lg:mx-auto [&_strong]:font-semibold [&_strong]:text-white"
                  itemProp="description"
                >
                With <strong>3+ years shipping code that handles real traffic</strong>,
                I turn product ideas into live web and mobile apps using React, Next.js, React
                Native (Expo), Node.js, and PostgreSQL/SQLite. My engineering decisions are backed
                by <strong>1,150+ LeetCode problems solved</strong>, whether you need a SaaS
                platform, mobile app, or backend API.
              </p>
              </HeroItem>

              <HeroItem>
                <div className="flex w-full min-w-0 max-w-full flex-col gap-8">
                  <StaggerContainer
                  className="flex w-full min-w-0 flex-wrap justify-center gap-2 p-0 lg:justify-start"
                  aria-label="Core skills and services"
                >
                  {heroTags.map(({ label, icon: Icon, iconClassName, rimTone }) => (
                    <StaggerItem key={label}>
                      <span className={cn(heroTagClassName, heroTagRimToneClassNames[rimTone])}>
                        <Icon className={iconClassName} aria-hidden={true} />
                        <span>{label}</span>
                      </span>
                    </StaggerItem>
                  ))}
                </StaggerContainer>

                <div className="flex w-full min-w-0 flex-wrap items-center justify-center gap-3 lg:justify-start">
                  <CtaLink
                    href="/contact"
                    title="Start a project or request a free technical scope with Tayyab"
                  >
                    Start a Project
                    <ArrowRight className="size-[1.05rem]" aria-hidden="true" />
                  </CtaLink>
                  <CtaLink
                    href="/projects"
                    variant="secondary"
                    title="View Tayyab's live production web development projects"
                  >
                    <CirclePlay
                      className="size-[1.05rem] shrink-0 text-violet-200/95"
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                    Explore Live Work
                  </CtaLink>
                  <Link
                    href="/Tayyab-CV.pdf"
                    download
                    title="Download Tayyab's Full Stack Developer CV"
                    className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-medium whitespace-nowrap text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline sm:text-sm"
                  >
                    <Download className="size-4 text-white/90" aria-hidden="true" />
                    Download CV
                  </Link>
                </div>

                <p className="text-xs leading-relaxed text-slate-400/90 max-lg:text-center">
                  <span className="font-medium text-emerald-300">✓ Available for freelance &amp; contract</span>{" "}
                  · Replies within a few hours · Remote worldwide
                </p>
                </div>
              </HeroItem>
            </HeroStagger>

            <div className="relative mx-auto flex min-h-[380px] w-full min-w-0 max-w-full items-end justify-center overflow-x-clip sm:max-w-[620px] lg:mx-0 lg:min-h-[560px] lg:max-w-none lg:justify-end lg:overflow-visible">
              <HeroImageReveal className="relative mx-auto w-full min-w-0 max-w-[min(100%,580px)] min-h-[clamp(400px,78vw,580px)] sm:max-w-[620px] sm:min-h-[clamp(440px,62vw,580px)] lg:ml-auto lg:mr-[-0.5rem] lg:w-[min(100%,640px)] lg:min-h-[480px]">
                <ParallaxScroll offset={30}>
                  <OptimizedPicture
                    src={PROFILE_IMAGE}
                    alt="Professional portrait of Tayyab, full stack developer"
                    title="Tayyab | Full Stack Developer"
                    width={540}
                    height={620}
                    priority
                    pictureClassName="relative z-[2] mx-auto w-[min(100%,460px)] sm:w-[min(100%,500px)] lg:-ml-4 lg:mr-auto lg:w-[min(100%,540px)]"
                    className="mx-auto block w-full object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)] [mask-image:linear-gradient(to_bottom,#000_78%,transparent_100%)]"
                    itemProp="image"
                  />
                </ParallaxScroll>

                <div
                  className={cn(
                    statusBadgeClassName,
                    "absolute bottom-7 left-1/2 z-[6] inline-flex -translate-x-1/2 items-center gap-2.5 lg:right-6 lg:bottom-10 lg:left-auto lg:translate-x-0",
                  )}
                >
                  <span
                    className="size-[0.65rem] shrink-0 rounded-full bg-[#22e56b] shadow-[0_0_12px_rgba(34,229,107,0.95),0_0_24px_rgba(34,229,107,0.5)]"
                    aria-hidden="true"
                  />
                  <span className="text-[0.94rem] font-semibold tracking-[-0.01em] text-white">
                    Available for work
                  </span>
                </div>

                <figure
                  className={cn(
                    heroCodeCardClassName,
                    "absolute right-1 bottom-[4.75rem] z-[5] m-0 hidden w-[min(264px,88vw)] max-w-[calc(100%-1rem)] -rotate-[7deg] origin-center px-4 py-3.5 sm:block sm:top-[47%] sm:right-[-2%] sm:bottom-auto sm:w-[min(268px,38vw)] md:top-[45%] md:right-[-3%] md:w-[274px] lg:top-[44%] lg:right-[-2%] lg:w-[290px] xl:top-[43%] xl:right-[-4%]",
                  )}
                >
                  <figcaption className="sr-only">Developer profile code snippet</figcaption>
                  <div className="mb-2.5 flex items-center gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-[#FF5F56] shadow-[0_0_6px_rgba(255,95,86,0.45)]" />
                    <span className="size-2.5 rounded-full bg-[#FFBD2E] shadow-[0_0_6px_rgba(255,189,46,0.45)]" />
                    <span className="size-2.5 rounded-full bg-[#27C93F] shadow-[0_0_6px_rgba(39,201,63,0.45)]" />
                  </div>
                  <pre className="relative z-[1] m-0 font-mono text-[0.72rem] leading-[1.6] font-medium whitespace-pre-wrap">
                    <code>
                      <span className="text-purple-400">const</span>{" "}
                      <span className="text-slate-100">developer = {"{"}</span>
                      {"\n  "}
                      <span className="text-fuchsia-400">name</span>
                      <span className="text-slate-200">: </span>
                      <span className="text-emerald-300 [text-shadow:0_0_10px_rgba(110,231,183,0.28)]">
                        &apos;Tayyab&apos;
                      </span>
                      <span className="text-slate-200">,</span>
                      {"\n  "}
                      <span className="text-fuchsia-400">role</span>
                      <span className="text-slate-200">: </span>
                      <span className="text-emerald-300 [text-shadow:0_0_10px_rgba(110,231,183,0.28)]">
                        &apos;Full Stack &amp; Mobile Dev&apos;
                      </span>
                      <span className="text-slate-200">,</span>
                      {"\n  "}
                      <span className="text-fuchsia-400">passion</span>
                      <span className="text-slate-200">: </span>
                      <span className="text-emerald-300 [text-shadow:0_0_10px_rgba(110,231,183,0.28)]">
                        &apos;Building fast web &amp;{"\n  "}mobile products&apos;
                      </span>
                      {"\n"}
                      <span className="text-slate-100">{"}"}</span>
                    </code>
                  </pre>
                </figure>
              </HeroImageReveal>
            </div>
          </div>

          <div className="mt-auto pt-2">
            <div className={statsBarClassName}>
              <StaggerContainer
                className="grid grid-cols-2 lg:grid-cols-4"
                aria-label="Professional highlights"
              >
                {heroStats.map(({ icon: Icon, value, label, tone }, index) => (
                  <StaggerItem
                    key={label}
                    className={cn(
                      "relative flex items-center justify-start gap-3.5 px-4 py-4 sm:px-6 lg:justify-center lg:px-5 lg:py-5",
                      index < 2 && "max-lg:border-b max-lg:border-white/[0.07]",
                      index % 2 === 0 && "max-lg:border-r max-lg:border-white/[0.07]",
                    )}
                  >
                    <span className={statIconClassName(tone)} aria-hidden="true">
                      <Icon className="relative z-[1] size-5 sm:size-[1.35rem]" strokeWidth={1.9} />
                    </span>
                    <div className="flex min-w-0 flex-col gap-[0.2rem]">
                      <p className="m-0 text-[clamp(1.35rem,3.2vw,1.65rem)] leading-[1.05] font-bold text-white">
                        {value}
                      </p>
                      <p className="m-0 text-[clamp(0.72rem,2vw,0.82rem)] leading-[1.35] text-slate-300/85">
                        {label}
                      </p>
                    </div>
                    {index < heroStats.length - 1 ? (
                      <span
                        className="pointer-events-none absolute top-1/2 right-0 hidden h-10 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-white/20 to-transparent lg:block"
                        aria-hidden="true"
                      />
                    ) : null}
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </div>
        </div>
      </header>

      <section
        className="relative mx-auto max-w-[1200px] px-5 py-20 sm:px-6 lg:px-4"
        aria-labelledby="home-about-heading"
      >
        <FadeIn className="relative z-[2] mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-blue-300/70 uppercase">
            About
          </p>

          <h2
            id="home-about-heading"
            className="mx-auto mb-6 max-w-4xl text-[clamp(1.85rem,5vw,2.75rem)] leading-[1.15] font-bold tracking-tight text-white"
          >
            <span className="block">
              Full stack developer who ships{" "}
              <span className="whitespace-nowrap text-glass-gradient">
                real products
              </span>
            </span>
            <span className="block">not just code</span>
          </h2>

          <div className="mx-auto mb-8 h-px w-12 bg-white/15" aria-hidden="true" />

          <p className="mb-5 text-base leading-relaxed text-slate-400 sm:text-[1.05rem] sm:leading-[1.85]">
            I&apos;m Tayyab Aslam, a{" "}
            <strong className="font-semibold text-slate-200">
              full stack &amp; mobile app developer
            </strong>{" "}
            and founder of{" "}
            <a
              href="https://taylancetech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-violet-300 underline decoration-violet-400/35 underline-offset-2 hover:text-violet-200"
            >
              Taylance Tech
            </a>
            , partnering with startups, SaaS teams, and growing businesses to turn product ideas into{" "}
            <strong className="font-semibold text-slate-200">
              reliable, well-architected software
            </strong>.
          </p>

          <p className="mb-5 text-base leading-relaxed text-slate-400 sm:text-[1.05rem] sm:leading-[1.85]">
            From responsive React websites and offline-first React Native apps to RESTful APIs,
            PostgreSQL data layers, and cloud deployments, I own the full delivery cycle. Every
            decision, from component architecture to database indexing, is guided by a focus on{" "}
            <strong className="font-semibold text-slate-200">
              performance, maintainability, and long-term value
            </strong>.{" "}
            If you&apos;re looking to{" "}
            <strong className="font-semibold text-slate-200">
              hire an engineer who treats your product like their own
            </strong>{" "}
            let&apos;s talk.
          </p>

          <div className="mt-2 flex justify-center">
            <CtaLink href="/about" title="Read Tayyab's full professional background and achievements">
              Learn more about Tayyab
              <ArrowRight className="size-[1.05rem]" aria-hidden="true" />
            </CtaLink>
          </div>
        </FadeIn>
      </section>

      <FadeIn>
        <TechStackSection />
      </FadeIn>

      <section
        id="project"
        className="relative mx-auto max-w-[1200px] px-5 py-20 sm:px-6 lg:px-4"
        aria-labelledby="home-projects-heading"
      >
        <FadeIn className="relative z-[2]">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-blue-300/70 uppercase">
              Projects
            </p>

            <h2
              id="home-projects-heading"
              className="mx-auto max-w-4xl text-[clamp(1.85rem,5vw,2.75rem)] leading-[1.15] font-bold tracking-tight text-white"
            >
              <span className="block">Production software for</span>
              <span className="block">
                <span className="whitespace-nowrap text-glass-gradient">
                  live operations
                </span>
              </span>
            </h2>

            <div className="mx-auto mt-6 mb-6 h-px w-12 bg-white/15" aria-hidden="true" />

            <p className="text-base leading-relaxed text-slate-400 sm:text-[1.05rem] sm:leading-[1.85]">
              Deployed{" "}
              <strong className="font-semibold text-slate-200">
                production web &amp; mobile applications
              </strong>{" "}
              including{" "}
              <Link
                href="/projects/tillqorin"
                className="font-semibold text-violet-300 underline decoration-violet-400/35 underline-offset-2 hover:text-violet-200"
              >
                Tillqorin POS
              </Link>
              ,{" "}
              <Link
                href="/projects/suffice"
                className="font-semibold text-violet-300 underline decoration-violet-400/35 underline-offset-2 hover:text-violet-200"
              >
                Suffice
              </Link>
              ,{" "}
              <Link
                href="/projects/auditbloc"
                className="font-semibold text-violet-300 underline decoration-violet-400/35 underline-offset-2 hover:text-violet-200"
              >
                AuditBloc
              </Link>
              ,{" "}
              <Link
                href="/projects/taylance-crm"
                className="font-semibold text-violet-300 underline decoration-violet-400/35 underline-offset-2 hover:text-violet-200"
              >
                Taylance CRM
              </Link>
              ,{" "}
              <Link
                href="/projects/relay"
                className="font-semibold text-violet-300 underline decoration-violet-400/35 underline-offset-2 hover:text-violet-200"
              >
                Relay
              </Link>
              , SaaS dashboards, REST APIs, offline SQLite apps, and client work built with React,
              Next.js, React Native, Node.js, and PostgreSQL.
            </p>
          </div>

          <ProjectsShowcase
            projects={homeFeaturedProjects}
            listLabel="Featured full stack web development projects"
          />

          <div className="mt-10 flex justify-center">
            <CtaLink
              href="/projects"
              title="View Tayyab's complete web development project portfolio"
            >
              View all projects
              <ArrowRight className="size-[1.05rem]" aria-hidden="true" />
            </CtaLink>
          </div>
        </FadeIn>
      </section>

      <FadeIn>
        <ExperienceHomePreview
          latestMilestone={careerRoadmapMilestones[0]}
          upcomingMilestones={careerRoadmapMilestones.slice(1, 4)}
        />
      </FadeIn>

      <FadeIn>
        <TestimonialsSection testimonials={clientTestimonials} variant="home" />
      </FadeIn>

      <FadeIn>
        <ServicesHomePreview services={portfolioServices} />
      </FadeIn>

      <FadeIn>
        <BlogHomePreview posts={featuredBlogPosts} />
      </FadeIn>

      <FadeIn>
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <FaqSection
            headingId="home-faq-heading"
            title="Frequently asked questions"
            description="Clear answers about my full stack development experience, featured production products, and availability for hire."
            items={homeFaq}
            footerLead="Have a project in mind or want to discuss a role?"
            ctas={[
              {
                label: "Get in touch",
                href: "/contact",
                title: "Contact Tayyab for projects or roles",
                variant: "primary",
              },
              {
                label: "View all projects",
                href: "/projects",
                title: "Browse complete project portfolio",
                variant: "secondary",
              },
            ]}
          />
        </div>
      </FadeIn>

      <FadeIn>
        <ContactHomePreview />
      </FadeIn>
    </>
  )
}
