"use client"

import {
  motion,
  type MotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

export type ExperienceStackMetaItem = {
  readonly id: string
  readonly roadmapYear: string
  readonly roleTitle: string
  readonly organization: string
  readonly platformLabel: string
  readonly kind: "freelance" | "client" | "vision"
  readonly isCurrent: boolean
}

type ExperienceRoadmapStackProps = {
  items: readonly ExperienceStackMetaItem[]
  cards: readonly ReactNode[]
  listLabel: string
}

type StackedExperienceSlotProps = {
  card: ReactNode
  index: number
  total: number
  progress: MotionValue<number>
  reducedMotion: boolean | null
}

function StackedExperienceSlot({
  card,
  index,
  total,
  progress,
  reducedMotion,
}: StackedExperienceSlotProps) {
  const isLast = index === total - 1
  const totalSteps = Math.max(total - 1, 1)
  const rangeStart = isLast ? 0 : index / totalSteps
  const depthFromTop = total - 1 - index
  const targetScale = isLast ? 1 : Math.max(0.86, 1 - depthFromTop * 0.032)
  const targetDim = isLast ? 0 : Math.min(0.48, depthFromTop * 0.12)

  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale])
  const dimOpacity = useTransform(progress, [rangeStart, 1], [0, targetDim])

  return (
    <li
      className={cn(
        "list-none",
        !reducedMotion &&
          "sticky top-[calc(var(--stack-base)+var(--stack-index)*var(--stack-step))]",
      )}
      style={{ "--stack-index": index, zIndex: index + 1 } as CSSProperties}
    >
      <motion.div
        style={reducedMotion ? undefined : { scale, transformOrigin: "top center" }}
        className="relative will-change-transform"
      >
        {card}
        {!reducedMotion && !isLast ? (
          <motion.div
            aria-hidden="true"
            style={{ opacity: dimOpacity }}
            className="pointer-events-none absolute inset-0 z-[15] rounded-2xl bg-[#020106]"
          />
        ) : null}
      </motion.div>
    </li>
  )
}

function waypointDotClass(item: ExperienceStackMetaItem, isActive: boolean, isReached: boolean) {
  if (isActive) {
    return "scale-125 bg-white shadow-[0_0_10px_rgba(56,214,255,0.85)]"
  }
  if (!isReached) {
    return "bg-white/20"
  }
  if (item.kind === "client") {
    return "bg-amber-300/90"
  }
  if (item.kind === "vision") {
    return "bg-violet-300/80"
  }
  return "bg-cyan-300/85"
}

export function ExperienceRoadmapStack({
  items,
  cards,
  listLabel,
}: ExperienceRoadmapStackProps) {
  const stackRef = useRef<HTMLDivElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const orbRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  const [activeIndex, setActiveIndex] = useState(0)
  const [railTravel, setRailTravel] = useState(320)

  const total = items.length
  const totalSteps = Math.max(total - 1, 1)
  const activeItem = items[activeIndex] ?? items[0]

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start 150px", "end 86%"],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    mass: 0.25,
  })

  const orbY = useTransform(smoothProgress, [0, 1], [0, railTravel])

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const nextIdx = Math.min(total - 1, Math.max(0, Math.round(latest * totalSteps)))
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx))
  })

  useEffect(() => {
    const railEl = railRef.current
    const orbEl = orbRef.current
    if (!railEl || !orbEl) return

    const measure = () => {
      const nextTravel = Math.max(0, railEl.clientHeight - orbEl.offsetHeight)
      setRailTravel((prev) => (Math.abs(prev - nextTravel) < 1 ? prev : nextTravel))
    }

    measure()
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure)
      return () => {
        window.removeEventListener("resize", measure)
      }
    }

    const observer = new ResizeObserver(measure)
    observer.observe(railEl)
    observer.observe(orbEl)
    return () => {
      observer.disconnect()
    }
  }, [])

  const scrollToMilestone = (index: number) => {
    const stackEl = stackRef.current
    if (!stackEl) return
    const rect = stackEl.getBoundingClientRect()
    const docTop = rect.top + window.scrollY
    const startY = docTop - 150
    const endY = docTop + rect.height - window.innerHeight * 0.86
    const span = Math.max(0, endY - startY)
    const targetY = startY + (index / totalSteps) * span
    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: reducedMotion ? "auto" : "smooth",
    })
  }

  return (
    <div
      ref={stackRef}
      className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-x-3 md:grid-cols-[minmax(175px,225px)_3rem_minmax(0,1fr)] md:gap-x-6"
    >
      {/* Column 1: Sticky Active Year & Clickable Milestone Index (desktop) */}
      <aside
        className="sticky top-[132px] hidden flex-col self-start pr-2 md:flex"
        aria-label="Timeline index"
      >
        {activeItem ? (
          <div className="mb-6">
            <p className="font-mono text-3xl font-bold tracking-tight tabular-nums text-glass-gradient lg:text-4xl">
              {activeItem.roadmapYear}
            </p>
            <p className="mt-1.5 text-[0.68rem] font-semibold tracking-[0.12em] text-slate-400 uppercase leading-relaxed">
              {activeItem.platformLabel}
            </p>
          </div>
        ) : null}

        <nav aria-label="Jump to experience milestone">
          <ul className="space-y-1.5 list-none">
            {items.map((item, index) => {
              const isActive = index === activeIndex
              return (
                <li key={item.id} className="list-none">
                  <button
                    type="button"
                    onClick={() => scrollToMilestone(index)}
                    aria-current={isActive ? "step" : undefined}
                    className={cn(
                      "w-full cursor-pointer rounded-xl border px-3 py-2 text-left transition-colors duration-200",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020106]",
                      isActive
                        ? "border-white/15 bg-white/[0.06] text-white"
                        : "border-transparent bg-transparent text-slate-400 hover:bg-white/[0.03] hover:text-slate-200",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "font-mono text-xs font-semibold tabular-nums",
                          isActive ? "text-violet-300" : "text-slate-500",
                        )}
                      >
                        {item.roadmapYear}
                      </span>
                      {item.isCurrent ? (
                        <span className="inline-flex shrink-0 items-center gap-1.5">
                          {index === total - 1 ? (
                            <span className="text-[0.6rem] font-semibold tracking-[0.08em] text-emerald-300/90 uppercase">
                              Latest
                            </span>
                          ) : null}
                          <span
                            className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.75)]"
                            aria-hidden="true"
                          />
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-0.5 truncate text-xs font-medium">{item.roleTitle}</p>
                    <p className="truncate text-[0.68rem] text-slate-500">{item.organization}</p>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>

      {/* Column 2: Sticky Timeline Rail + Scroll-Traveling Circle Orb */}
      <div
        className={cn(
          "flex justify-center self-start",
          !reducedMotion && "sticky top-[96px] md:top-[132px]",
        )}
        aria-hidden="true"
      >
        <div
          ref={railRef}
          className="relative flex h-[340px] w-10 justify-center sm:h-[400px] md:h-[460px]"
        >
          {/* Rail tracks inset by half-orb (18px/20px) so orb center aligns with top/bottom waypoints */}
          <div className="absolute inset-y-[18px] left-1/2 w-[2px] -translate-x-1/2 md:inset-y-[20px]">
            <div className="h-full w-full rounded-full bg-white/[0.1]" />
            <motion.div
              className="absolute inset-0 rounded-full will-change-transform"
              style={{
                scaleY: reducedMotion ? 1 : smoothProgress,
                transformOrigin: "top center",
                background:
                  "linear-gradient(180deg, #9B22FA 0%, #5346FF 48%, #1296FF 82%, #1BA8FF 100%)",
                boxShadow: "0 0 12px rgba(139, 92, 246, 0.5)",
              }}
            />
          </div>

          {/* Waypoint dots along the track */}
          <div className="pointer-events-none absolute inset-y-[18px] left-1/2 -translate-x-1/2 md:inset-y-[20px]">
            {items.map((item, index) => {
              const pct = (index / totalSteps) * 100
              const isActive = index === activeIndex
              const isReached = index <= activeIndex
              return (
                <span
                  key={item.id}
                  style={{ top: `${pct.toFixed(2)}%` }}
                  className={cn(
                    "absolute left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300",
                    waypointDotClass(item, isActive, isReached),
                  )}
                />
              )
            })}
          </div>

          {/* Scroll-linked traveling glowing circle orb */}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center">
            <motion.div
              ref={orbRef}
              style={reducedMotion ? undefined : { y: orbY }}
              className="relative flex size-9 items-center justify-center rounded-full border-2 border-solid border-white/35 bg-[rgba(8,12,26,0.96)] shadow-[0_0_22px_rgba(139,92,246,0.45),0_0_10px_rgba(27,168,255,0.3)] will-change-transform md:size-10"
            >
              <span className="size-2.5 rounded-full bg-[linear-gradient(135deg,#C084FC_0%,#38D6FF_100%)] shadow-[0_0_10px_rgba(56,214,255,0.85)]" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Column 3: Sticky-Stacking Experience Card Deck */}
      <div className="min-w-0">
        <ol
          className={cn(
            "relative flex list-none flex-col gap-10 pb-6 sm:gap-14 md:gap-20",
            "[--stack-base:92px] [--stack-step:10px] md:[--stack-base:132px] md:[--stack-step:14px]",
          )}
          aria-label={listLabel}
        >
          {items.map((item, index) => (
            <StackedExperienceSlot
              key={item.id}
              card={cards[index]}
              index={index}
              total={total}
              progress={smoothProgress}
              reducedMotion={reducedMotion}
            />
          ))}
        </ol>
      </div>
    </div>
  )
}
