"use client"

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Globe, ScanSearch, ShieldCheck, Webhook } from "lucide-react"
import Image from "next/image"
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"
import {
  SiFfmpeg,
  SiFramer,
  SiGit,
  SiGithubactions,
  SiLeetcode,
  SiLinux,
  SiMui,
  SiOpenai,
  SiPrisma,
  SiRedis,
  SiShadcnui,
  SiTypescript,
  SiVercel,
  SiVite,
  SiWebrtc,
} from "react-icons/si"

import {
  activePillSurfaceClassName,
  skillCardClassName,
  techPanelClassName,
  techTabInactiveClassName,
} from "@/components/site/site-styles"
import {
  techStackCategories,
  type TechStackCategory,
  type TechStackIconKey,
} from "@/lib/data/tech-stack"
import { cn } from "@/lib/utils"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect

function techIconSrc(filename: string) {
  return `/images/tech-icons/${encodeURIComponent(filename)}`
}

const darkTechIconFiles = new Set(["nextjs.svg", "socket.io.svg", "authentication.svg"])

const vectorTechIcons: Record<TechStackIconKey, ReactNode> = {
  typescript: <SiTypescript className="size-[20px] shrink-0 text-[#3178C6]" aria-hidden="true" />,
  shadcn: <SiShadcnui className="size-[19px] shrink-0 text-slate-100" aria-hidden="true" />,
  framer: <SiFramer className="size-[19px] shrink-0 text-[#0055FF]" aria-hidden="true" />,
  mui: <SiMui className="size-[20px] shrink-0 text-[#007FFF]" aria-hidden="true" />,
  vite: <SiVite className="size-[20px] shrink-0 text-[#646CFF]" aria-hidden="true" />,
  rest: <Globe className="size-[20px] shrink-0 text-cyan-400" aria-hidden="true" />,
  webrtc: <SiWebrtc className="size-[20px] shrink-0 text-sky-400" aria-hidden="true" />,
  webhooks: <Webhook className="size-[20px] shrink-0 text-indigo-400" aria-hidden="true" />,
  playwright: <ScanSearch className="size-[20px] shrink-0 text-emerald-400" aria-hidden="true" />,
  ffmpeg: <SiFfmpeg className="size-[19px] shrink-0 text-[#007808]" aria-hidden="true" />,
  redis: <SiRedis className="size-[20px] shrink-0 text-[#DC382D]" aria-hidden="true" />,
  prisma: <SiPrisma className="size-[20px] shrink-0 text-teal-300" aria-hidden="true" />,
  git: <SiGit className="size-[20px] shrink-0 text-[#F05032]" aria-hidden="true" />,
  cicd: <SiGithubactions className="size-[20px] shrink-0 text-[#2088FF]" aria-hidden="true" />,
  vercel: <SiVercel className="size-[18px] shrink-0 text-white" aria-hidden="true" />,
  linux: <SiLinux className="size-[20px] shrink-0 text-[#FCC624]" aria-hidden="true" />,
  leetcode: <SiLeetcode className="size-[20px] shrink-0 text-[#FFA116]" aria-hidden="true" />,
  openai: <SiOpenai className="size-[20px] shrink-0 text-[#10A37F]" aria-hidden="true" />,
  wcag: <ShieldCheck className="size-[20px] shrink-0 text-rose-400" aria-hidden="true" />,
}

const techBarPalettes: readonly { gradient: string; glow: string }[] = [
  {
    gradient: "linear-gradient(90deg, #9B22FA 0%, #5346FF 52%, #1BA8FF 100%)",
    glow: "0 0 12px rgba(96, 86, 255, 0.36)",
  },
  {
    gradient: "linear-gradient(90deg, #7C3AED 0%, #A855F7 52%, #E879F9 100%)",
    glow: "0 0 12px rgba(192, 92, 248, 0.34)",
  },
  {
    gradient: "linear-gradient(90deg, #4F46E5 0%, #2563EB 52%, #22D3EE 100%)",
    glow: "0 0 12px rgba(34, 211, 238, 0.34)",
  },
  {
    gradient: "linear-gradient(90deg, #1D4ED8 0%, #0EA5E9 54%, #38BDF8 100%)",
    glow: "0 0 12px rgba(56, 189, 248, 0.36)",
  },
  {
    gradient: "linear-gradient(90deg, #A855F7 0%, #6366F1 52%, #3B82F6 100%)",
    glow: "0 0 12px rgba(99, 102, 241, 0.36)",
  },
  {
    gradient: "linear-gradient(90deg, #06B6D4 0%, #3B82F6 54%, #8B5CF6 100%)",
    glow: "0 0 12px rgba(59, 130, 246, 0.36)",
  },
  {
    gradient: "linear-gradient(90deg, #C026D3 0%, #8B5CF6 52%, #60A5FA 100%)",
    glow: "0 0 12px rgba(168, 85, 247, 0.34)",
  },
  {
    gradient: "linear-gradient(90deg, #2563EB 0%, #38BDF8 55%, #67E8F9 100%)",
    glow: "0 0 12px rgba(56, 214, 255, 0.36)",
  },
  {
    gradient: "linear-gradient(90deg, #4338CA 0%, #7C3AED 50%, #D946EF 100%)",
    glow: "0 0 12px rgba(168, 85, 247, 0.34)",
  },
  {
    gradient: "linear-gradient(90deg, #14B8A6 0%, #06B6D4 52%, #3B82F6 100%)",
    glow: "0 0 12px rgba(20, 184, 166, 0.34)",
  },
  {
    gradient: "linear-gradient(90deg, #D946EF 0%, #7E56FF 52%, #1BA8FF 100%)",
    glow: "0 0 12px rgba(126, 86, 255, 0.36)",
  },
  {
    gradient: "linear-gradient(90deg, #38D6FF 0%, #4F7EFF 52%, #9B22FA 100%)",
    glow: "0 0 12px rgba(79, 126, 255, 0.36)",
  },
]

const categoryHeadingColors: Record<TechStackCategory["rim"], string> = {
  violet: "text-violet-300",
  blue: "text-cyan-300",
  purple: "text-purple-300",
  pink: "text-fuchsia-300",
}

type TechStackSectionProps = {
  className?: string
}

/** Snap proficiency bars and percentage counters inside a panel to their final values. */
function snapPanelToFinal(wrapEl: HTMLDivElement) {
  const heading = wrapEl.querySelector<HTMLElement>("[data-panel-heading]")
  const cards = wrapEl.querySelectorAll<HTMLElement>("[data-skill-card]")
  const bars = wrapEl.querySelectorAll<HTMLElement>("[data-skill-bar]")
  const pcts = wrapEl.querySelectorAll<HTMLElement>("[data-skill-pct]")
  if (heading) gsap.set(heading, { opacity: 1, y: 0 })
  if (cards.length) gsap.set(cards, { opacity: 1, y: 0 })
  bars.forEach((bar) => {
    const target = Number(bar.dataset.target ?? 0)
    gsap.set(bar, { scaleX: target / 100 })
  })
  pcts.forEach((el) => {
    el.textContent = `${Number(el.dataset.target ?? 0)}%`
  })
}

function SkillRow({
  item,
  categoryIndex,
  index,
}: {
  item: TechStackCategory["items"][number]
  categoryIndex: number
  index: number
}) {
  const palette = techBarPalettes[(categoryIndex * 3 + index) % techBarPalettes.length]
  const isDarkIcon = Boolean(item.icon && darkTechIconFiles.has(item.icon))

  return (
    <li className="list-none">
      <div
        data-skill-card
        className={cn(skillCardClassName(categoryIndex * 2 + index), "px-4 py-3.5")}
      >
        <div className="mb-2.5 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            {item.icon ? (
              <Image
                src={techIconSrc(item.icon)}
                alt=""
                width={22}
                height={22}
                className={cn(
                  "size-[22px] shrink-0 object-contain",
                  isDarkIcon && "opacity-95 brightness-0 invert",
                )}
                aria-hidden="true"
              />
            ) : item.iconKey ? (
              <span className="flex size-[22px] shrink-0 items-center justify-center">
                {vectorTechIcons[item.iconKey]}
              </span>
            ) : (
              <span
                className="flex size-[22px] shrink-0 items-center justify-center rounded-md bg-white/5 text-[0.55rem] font-bold text-violet-300"
                aria-hidden="true"
              >
                {item.name.charAt(0)}
              </span>
            )}
            <span className="truncate text-sm font-medium text-slate-100">{item.name}</span>
          </div>
          <span
            data-skill-pct
            data-target={item.proficiency}
            className="shrink-0 text-xs font-semibold tabular-nums text-slate-200"
          >
            {item.proficiency}%
          </span>
        </div>
        <div
          className="h-2 overflow-hidden rounded-full bg-[rgba(10,14,38,0.85)] shadow-[inset_0_1px_3px_rgba(0,0,0,0.6),inset_0_0_0_1px_rgba(148,163,255,0.08)]"
          role="progressbar"
          aria-valuenow={item.proficiency}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${item.name} proficiency`}
        >
          <div
            data-skill-bar
            data-target={item.proficiency}
            className="relative h-full w-full origin-left rounded-full after:pointer-events-none after:absolute after:inset-x-0 after:top-0 after:h-[1px] after:bg-white/30"
            style={{
              backgroundImage: palette.gradient,
              boxShadow: palette.glow,
              transform: "scaleX(0)",
            }}
          />
        </div>
      </div>
    </li>
  )
}

export function TechStackSection({ className }: TechStackSectionProps) {
  const [activeId, setActiveId] = useState(techStackCategories[0].id)
  const activeIndex = Math.max(
    0,
    techStackCategories.findIndex((c) => c.id === activeId),
  )
  const active = techStackCategories[activeIndex] ?? techStackCategories[0]

  const sectionRef = useRef<HTMLElement>(null)
  const panelWrapRef = useRef<HTMLDivElement>(null)
  const prevHeightRef = useRef<number | null>(null)
  const hasEnteredRef = useRef(false)
  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null)
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null)

  const playPanelReveal = useCallback((isTabSwitch: boolean) => {
    const wrapEl = panelWrapRef.current
    if (!wrapEl) return

    activeTimelineRef.current?.kill()

    const heading = wrapEl.querySelector<HTMLElement>("[data-panel-heading]")
    const cards = wrapEl.querySelectorAll<HTMLElement>("[data-skill-card]")
    const bars = wrapEl.querySelectorAll<HTMLElement>("[data-skill-bar]")
    const pcts = wrapEl.querySelectorAll<HTMLElement>("[data-skill-pct]")

    if (heading) gsap.set(heading, { opacity: 0, y: 8 })
    if (cards.length) gsap.set(cards, { opacity: 0, y: isTabSwitch ? 10 : 16 })
    if (bars.length) gsap.set(bars, { scaleX: 0 })
    pcts.forEach((el) => {
      el.textContent = "0%"
    })

    const tl = gsap.timeline()
    activeTimelineRef.current = tl

    if (heading) {
      tl.to(heading, { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" }, 0)
    }
    if (cards.length) {
      tl.to(
        cards,
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.032,
          ease: "power2.out",
        },
        0.04,
      )
    }
    if (bars.length) {
      tl.to(
        bars,
        {
          scaleX: (_i, el) => Number((el as HTMLElement).dataset.target ?? 0) / 100,
          duration: 0.88,
          stagger: 0.04,
          ease: "power3.out",
        },
        0.12,
      )
    }
    pcts.forEach((el, i) => {
      const target = Number(el.dataset.target ?? 0)
      const counter = { value: 0 }
      tl.to(
        counter,
        {
          value: target,
          duration: 0.88,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = `${Math.round(counter.value)}%`
          },
        },
        0.12 + i * 0.04,
      )
    })
  }, [])

  useEffect(() => {
    const sectionEl = sectionRef.current
    const wrapEl = panelWrapRef.current
    if (!sectionEl || !wrapEl) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      hasEnteredRef.current = true
      snapPanelToFinal(wrapEl)
      return
    }

    const heading = wrapEl.querySelector<HTMLElement>("[data-panel-heading]")
    const cards = wrapEl.querySelectorAll<HTMLElement>("[data-skill-card]")
    const bars = wrapEl.querySelectorAll<HTMLElement>("[data-skill-bar]")
    const pcts = wrapEl.querySelectorAll<HTMLElement>("[data-skill-pct]")
    if (heading) gsap.set(heading, { opacity: 0, y: 8 })
    if (cards.length) gsap.set(cards, { opacity: 0, y: 16 })
    if (bars.length) gsap.set(bars, { scaleX: 0 })
    pcts.forEach((el) => {
      el.textContent = "0%"
    })

    scrollTriggerRef.current = ScrollTrigger.create({
      trigger: sectionEl,
      start: "top 80%",
      once: true,
      onEnter: () => {
        hasEnteredRef.current = true
        playPanelReveal(false)
      },
    })

    return () => {
      scrollTriggerRef.current?.kill()
      scrollTriggerRef.current = null
      activeTimelineRef.current?.kill()
      activeTimelineRef.current = null
    }
  }, [playPanelReveal])

  const handleTabChange = (nextId: string) => {
    if (nextId === activeId) return
    const wrapEl = panelWrapRef.current
    if (wrapEl) {
      gsap.killTweensOf(wrapEl)
      prevHeightRef.current = wrapEl.getBoundingClientRect().height
    }
    if (!hasEnteredRef.current) {
      hasEnteredRef.current = true
      scrollTriggerRef.current?.kill()
      scrollTriggerRef.current = null
    }
    setActiveId(nextId)
  }

  useIsomorphicLayoutEffect(() => {
    if (prevHeightRef.current === null) return
    const prevHeight = prevHeightRef.current
    prevHeightRef.current = null
    const wrapEl = panelWrapRef.current
    if (!wrapEl) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      snapPanelToFinal(wrapEl)
      return
    }

    const nextHeight = wrapEl.scrollHeight
    gsap.fromTo(
      wrapEl,
      { height: prevHeight, overflow: "hidden" },
      {
        height: nextHeight,
        duration: 0.44,
        ease: "power3.out",
        overwrite: "auto",
        onComplete: () => {
          gsap.set(wrapEl, { clearProps: "height,overflow" })
          ScrollTrigger.refresh()
        },
      },
    )
    playPanelReveal(true)
  }, [activeId, playPanelReveal])

  return (
    <section
      ref={sectionRef}
      id="tech-stack"
      className={cn(
        "relative mx-auto max-w-[1200px] scroll-mt-28 px-5 py-20 sm:px-6 lg:scroll-mt-32 lg:px-4",
        className,
      )}
      aria-labelledby="home-tech-stack-heading"
    >
      <div
        className="pointer-events-none absolute -left-16 top-1/3 h-56 w-56 rounded-full bg-violet-600/10 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative z-[2]">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-blue-300/70 uppercase">
            Tech stack
          </p>
          <h2
            id="home-tech-stack-heading"
            className="mx-auto max-w-4xl text-[clamp(1.85rem,5vw,2.75rem)] leading-[1.15] font-bold tracking-tight text-white"
          >
            Technologies I{" "}
            <span className="whitespace-nowrap text-glass-gradient">
              build with
            </span>
          </h2>
          <div className="mx-auto mt-6 mb-6 h-px w-12 bg-white/10" aria-hidden="true" />
          <p className="text-base leading-relaxed text-slate-400 sm:text-[1.05rem] sm:leading-[1.85]">
            Depth across frontend, backend, real-time systems, databases, cloud DevOps, and AI —
            proven across production SaaS platforms, client deliveries, and 1,150+ algorithmic
            challenges.
          </p>
        </div>

        <div
          className="mb-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          role="tablist"
          aria-label="Technology categories"
        >
          {techStackCategories.map((category, index) => {
            const isActive = category.id === activeId
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                id={`tech-tab-${category.id}`}
                aria-selected={isActive}
                aria-controls={`tech-panel-${category.id}`}
                onClick={() => handleTabChange(category.id)}
                className={cn(
                  "relative isolate cursor-pointer shrink-0 rounded-full border-0 px-4 py-2.5 text-xs font-semibold tracking-wide sm:px-5 sm:text-sm",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020106]",
                  isActive ? activePillSurfaceClassName : techTabInactiveClassName(index),
                )}
              >
                <span className="sm:hidden">{category.shortLabel}</span>
                <span className="hidden sm:inline">{category.label}</span>
              </button>
            )
          })}
        </div>

        <div className={cn(techPanelClassName(active.rim), "p-5 sm:p-8")}>
          <div ref={panelWrapRef} data-panel-wrap>
            <div
              key={active.id}
              role="tabpanel"
              id={`tech-panel-${active.id}`}
              aria-labelledby={`tech-tab-${active.id}`}
            >
              <h3
                data-panel-heading
                className={cn(
                  "mb-5 text-sm font-semibold tracking-[0.12em] uppercase",
                  categoryHeadingColors[active.rim],
                )}
              >
                {active.label}
              </h3>
              <ul className="grid list-none gap-3 sm:grid-cols-2 sm:gap-4" role="list">
                {active.items.map((item, index) => (
                  <SkillRow
                    key={item.name}
                    item={item}
                    categoryIndex={activeIndex}
                    index={index}
                  />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
