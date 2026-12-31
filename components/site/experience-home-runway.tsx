"use client"

import { ArrowRight, Briefcase, ExternalLink, Map, Rocket, type LucideIcon } from "lucide-react"
import Link from "next/link"
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react"

import { CtaLink } from "@/components/site/cta-link"
import {
  type CareerMilestone,
  type ExperienceIcon,
  milestoneCardTone,
  milestoneLeftAccent,
} from "@/components/site/experience-types"
import {
  experienceCardClassName,
  experienceSkillPillClassName,
  statIconClassName,
} from "@/components/site/site-styles"
import { cn } from "@/lib/utils"

const STEP_MS = 4000

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect

const milestoneIcons: Record<ExperienceIcon, LucideIcon> = {
  rocket: Rocket,
  briefcase: Briefcase,
  compass: Map,
}

function milestoneShortLabel(milestone: CareerMilestone): string {
  if (milestone.kind === "vision") return "Origin"
  if (milestone.kind === "client") return "Client"
  if (milestone.id === "upwork") return "Upwork"
  if (milestone.id === "fiverr") return "Freelance"
  if (milestone.isCurrent) return "Current"
  return milestone.roadmapYear
}

function splitRoleWords(title: string) {
  const words = title.split(" ")
  let globalIdx = 0
  return words.map((word, wordIdx) => {
    const chars = Array.from(word).map((ch) => ({
      ch,
      idx: globalIdx++,
    }))
    if (wordIdx < words.length - 1) {
      globalIdx += 1
    }
    return {
      chars,
      spaceAfter: wordIdx < words.length - 1,
    }
  })
}

type ExperienceHomeRunwayProps = {
  milestones: readonly CareerMilestone[]
}

export function ExperienceHomeRunway({ milestones }: ExperienceHomeRunwayProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const beamRef = useRef<HTMLDivElement>(null)
  const wrapFadeRef = useRef<HTMLDivElement>(null)
  const orbRef = useRef<HTMLDivElement>(null)
  const eyebrowLabelRef = useRef<HTMLSpanElement>(null)
  const roleCharsRef = useRef<HTMLSpanElement>(null)
  const cardBodyRef = useRef<HTMLDivElement>(null)
  const rippleRefs = useRef<(HTMLSpanElement | null)[]>([])
  const animsRef = useRef<{ beam: Animation | null; orb: Animation | null }>({
    beam: null,
    orb: null,
  })
  const spanRef = useRef(0)
  const shouldRunRef = useRef(false)
  const hasPlayedEntranceRef = useRef(false)

  const total = Math.max(1, milestones.length)
  const fullCycleMs = STEP_MS * total
  const travelOffset = total > 1 ? (total - 1) / total : 1
  const edgeInsetPct = 50 / total

  const [activeIndex, setActiveIndex] = useState(0)
  const [playNonce, setPlayNonce] = useState(0)
  const [hasEnteredOnce, setHasEnteredOnce] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isTabVisible, setIsTabVisible] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)

  const active = milestones[activeIndex] ?? milestones[0]
  const accent = milestoneLeftAccent(active)
  const ActiveIcon = milestoneIcons[active.icon]
  const stepNum = String(activeIndex + 1).padStart(2, "0")
  const activeShortLabel = milestoneShortLabel(active)
  const roleWords = splitRoleWords(active.roleTitle)

  shouldRunRef.current = isInView && !isHovered && !reducedMotion && isTabVisible

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const syncPreference = () => setReducedMotion(media.matches)
    syncPreference()
    media.addEventListener("change", syncPreference)
    return () => {
      media.removeEventListener("change", syncPreference)
    }
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section || typeof IntersectionObserver === "undefined") {
      setIsInView(true)
      setHasEnteredOnce(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        setIsInView(entry.isIntersecting)
        if (entry.isIntersecting) {
          setHasEnteredOnce(true)
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(section)
    return () => {
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    const onVisibilityChange = () => {
      setIsTabVisible(document.visibilityState === "visible")
    }
    document.addEventListener("visibilitychange", onVisibilityChange)
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange)
    }
  }, [])

  // One-shot WAAPI scroll-in stagger on first viewport entry (SSR stays opacity: 1)
  useEffect(() => {
    if (!hasEnteredOnce || reducedMotion || hasPlayedEntranceRef.current) return
    const section = sectionRef.current
    if (!section) return

    hasPlayedEntranceRef.current = true
    setPlayNonce((prev) => (prev === 0 ? 1 : prev))

    const targets = section.querySelectorAll<HTMLElement>("[data-runway-enter]")
    const entranceAnims: Animation[] = []
    targets.forEach((el, idx) => {
      entranceAnims.push(
        el.animate(
          [
            { opacity: 0, transform: "translate3d(0, 22px, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
          ],
          {
            duration: 540,
            delay: idx * 85,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "backwards",
          },
        ),
      )
    })

    return () => {
      entranceAnims.forEach((anim) => anim.cancel())
    }
  }, [hasEnteredOnce, reducedMotion])

  // Build / rebuild continuous WAAPI beam + orb animations cleanly on mount or track resize
  const buildLoaderAnims = useCallback(
    (preserveMs?: number) => {
      const trackEl = trackRef.current
      const beamEl = beamRef.current
      const orbEl = orbRef.current
      if (!trackEl || !beamEl || !orbEl) return

      animsRef.current.beam?.cancel()
      animsRef.current.orb?.cancel()

      if (reducedMotion) {
        animsRef.current = { beam: null, orb: null }
        const pct = total > 1 ? activeIndex / (total - 1) : 1
        const spanPx = Math.max(0, trackEl.offsetWidth)
        spanRef.current = spanPx
        beamEl.style.transform = `scaleX(${pct})`
        orbEl.style.transform = `translate3d(${(spanPx * pct).toFixed(1)}px, 0, 0)`
        return
      }

      const spanPx = Math.max(1, trackEl.offsetWidth)
      spanRef.current = spanPx

      const options: KeyframeAnimationOptions = {
        duration: fullCycleMs,
        iterations: Infinity,
        easing: "linear",
      }

      const beamAnim = beamEl.animate(
        [
          { transform: "scaleX(0)", offset: 0 },
          { transform: "scaleX(1)", offset: travelOffset },
          { transform: "scaleX(1)", offset: 1 },
        ],
        options,
      )
      const orbAnim = orbEl.animate(
        [
          { transform: "translate3d(0px, 0, 0)", offset: 0 },
          { transform: `translate3d(${spanPx.toFixed(1)}px, 0, 0)`, offset: travelOffset },
          { transform: `translate3d(${spanPx.toFixed(1)}px, 0, 0)`, offset: 1 },
        ],
        options,
      )

      if (typeof preserveMs === "number") {
        beamAnim.currentTime = preserveMs
        orbAnim.currentTime = preserveMs
      }

      if (!shouldRunRef.current) {
        beamAnim.pause()
        orbAnim.pause()
      }

      animsRef.current = { beam: beamAnim, orb: orbAnim }
    },
    [activeIndex, fullCycleMs, reducedMotion, total, travelOffset],
  )

  useEffect(() => {
    const trackEl = trackRef.current
    if (!trackEl) return

    buildLoaderAnims(activeIndex * STEP_MS)

    if (typeof ResizeObserver === "undefined") {
      return () => {
        animsRef.current.beam?.cancel()
        animsRef.current.orb?.cancel()
        animsRef.current = { beam: null, orb: null }
      }
    }

    const observer = new ResizeObserver(() => {
      const nextSpan = trackEl.offsetWidth
      if (Math.abs(nextSpan - spanRef.current) < 2) return
      const curTime = animsRef.current.orb?.currentTime
      buildLoaderAnims(typeof curTime === "number" ? curTime : activeIndex * STEP_MS)
    })
    observer.observe(trackEl)

    return () => {
      observer.disconnect()
      animsRef.current.beam?.cancel()
      animsRef.current.orb?.cancel()
      animsRef.current = { beam: null, orb: null }
    }
    // Only rebuild when reducedMotion or timeline shape changes; activeIndex updates stay seamless
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion, total])

  // Sync play/pause and drift-proof boundary advance to the continuous GPU clock
  useEffect(() => {
    if (reducedMotion) {
      const beamEl = beamRef.current
      const orbEl = orbRef.current
      const trackEl = trackRef.current
      if (beamEl && orbEl && trackEl) {
        const pct = total > 1 ? activeIndex / (total - 1) : 1
        beamEl.style.transform = `scaleX(${pct})`
        orbEl.style.transform = `translate3d(${(trackEl.offsetWidth * pct).toFixed(1)}px, 0, 0)`
      }
      return
    }

    const { beam, orb } = animsRef.current
    if (!beam || !orb) return

    if (!isInView || isHovered || !isTabVisible) {
      if (beam.playState === "running") beam.pause()
      if (orb.playState === "running") orb.pause()
      return
    }

    if (beam.playState === "paused") beam.play()
    if (orb.playState === "paused") orb.play()

    const rawTime = typeof orb.currentTime === "number" ? orb.currentTime : 0
    const cycleMs = ((rawTime % fullCycleMs) + fullCycleMs) % fullCycleMs
    const expectedStart = activeIndex * STEP_MS
    const ahead = (((cycleMs - expectedStart) % fullCycleMs) + fullCycleMs) % fullCycleMs
    const msUntilBoundary =
      ahead > STEP_MS * (total - 1)
        ? STEP_MS + (fullCycleMs - ahead)
        : Math.max(16, STEP_MS - ahead)

    const timer = window.setTimeout(() => {
      const nextIdx = (activeIndex + 1) % total
      if (activeIndex === total - 1 && nextIdx === 0) {
        wrapFadeRef.current?.animate(
          [{ opacity: 0.9 }, { opacity: 0 }],
          { duration: 420, easing: "ease-out" },
        )
      }
      setActiveIndex(nextIdx)
      setPlayNonce((prev) => prev + 1)
    }, msUntilBoundary)

    return () => {
      window.clearTimeout(timer)
    }
  }, [activeIndex, fullCycleMs, isHovered, isInView, isTabVisible, reducedMotion, total])

  // Compositor-thread WAAPI for 3D character-flip role title, eyebrow, body & node ripple
  useIsomorphicLayoutEffect(() => {
    if (playNonce === 0 || reducedMotion) return

    const animations: Animation[] = []
    const roleEl = roleCharsRef.current
    if (roleEl) {
      const chars = roleEl.querySelectorAll<HTMLElement>("[data-rchar]")
      chars.forEach((el) => {
        const idx = Number(el.dataset.ridx ?? "0")
        animations.push(
          el.animate(
            [
              { opacity: 0, transform: "translate3d(0, 16px, 0) rotateX(-70deg)" },
              { opacity: 1, transform: "translate3d(0, 0, 0) rotateX(0deg)" },
            ],
            {
              duration: 460,
              delay: idx * 16,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "backwards",
            },
          ),
        )
      })
    }

    if (eyebrowLabelRef.current) {
      animations.push(
        eyebrowLabelRef.current.animate(
          [
            { opacity: 0, transform: "translate3d(0, 6px, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
          ],
          { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" },
        ),
      )
    }

    if (cardBodyRef.current) {
      animations.push(
        cardBodyRef.current.animate(
          [
            { opacity: 0, transform: "translate3d(0, 8px, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
          ],
          { duration: 260, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" },
        ),
      )
      const pills = cardBodyRef.current.querySelectorAll<HTMLElement>("[data-rpill]")
      pills.forEach((pill, idx) => {
        animations.push(
          pill.animate(
            [
              { opacity: 0, transform: "translate3d(0, 8px, 0)" },
              { opacity: 1, transform: "translate3d(0, 0, 0)" },
            ],
            {
              duration: 240,
              delay: 80 + idx * 38,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "backwards",
            },
          ),
        )
      })
    }

    const rippleEl = rippleRefs.current[activeIndex]
    if (rippleEl) {
      animations.push(
        rippleEl.animate(
          [
            { transform: "scale(0.85)", opacity: 0.9 },
            { transform: "scale(2.5)", opacity: 0 },
          ],
          { duration: 680, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        ),
      )
    }

    return () => {
      animations.forEach((anim) => anim.cancel())
    }
  }, [activeIndex, playNonce, reducedMotion])

  const seekMilestone = useCallback(
    (nextIdx: number) => {
      if (nextIdx === activeIndex) return
      const { beam, orb } = animsRef.current
      if (!reducedMotion && beam && orb) {
        const targetMs = nextIdx * STEP_MS
        beam.currentTime = targetMs
        orb.currentTime = targetMs
      }
      setActiveIndex(nextIdx)
      setPlayNonce((prev) => prev + 1)
    },
    [activeIndex, reducedMotion],
  )

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative mx-auto w-full max-w-[1200px] scroll-mt-24 px-5 py-20 sm:px-6 lg:px-4"
      aria-labelledby="home-experience-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/2 h-72 w-[min(100%,760px)] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(99,102,241,0.14) 0%, transparent 68%)",
        }}
      />

      <div className="relative z-[2]">
        {/* Section Heading + Sculpted Unified Eyebrow Capsule */}
        <div data-runway-enter className="mx-auto mb-10 max-w-3xl text-center">
          <div className="mb-5 flex justify-center">
            <div className="relative isolate inline-flex max-w-full items-center gap-2.5 rounded-full bg-[rgba(6,9,26,0.88)] py-1.5 pl-1.5 pr-4 shadow-[0_8px_24px_rgba(0,0,0,0.44)] glass-rim glass-rim-badge [&>*]:relative [&>*]:z-[1]">
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.06] px-2.5 py-1">
                <span
                  className="size-1.5 rounded-full bg-[linear-gradient(135deg,#B82DFB_0%,#4F7EFF_55%,#12DCFF_100%)] shadow-[0_0_8px_rgba(56,214,255,0.68)]"
                  aria-hidden="true"
                />
                <span className="text-[11px] font-semibold tracking-[0.14em] text-white/95 uppercase">
                  Experience
                </span>
              </span>
              <span className="h-3.5 w-px shrink-0 bg-white/15" aria-hidden="true" />
              <span
                ref={eyebrowLabelRef}
                key={active.id}
                className="flex min-w-0 items-center gap-2"
              >
                <span className="text-xs font-bold tabular-nums text-glass-gradient">
                  {stepNum}
                </span>
                <span className="truncate text-xs font-medium tracking-[0.015em] text-slate-200">
                  {activeShortLabel}
                </span>
              </span>
            </div>
          </div>

          <h2
            id="home-experience-heading"
            className="mx-auto max-w-4xl text-[clamp(1.85rem,5vw,2.75rem)] leading-[1.15] font-bold tracking-tight text-white"
          >
            From first commit to{" "}
            <span className="whitespace-nowrap text-glass-gradient">
              live products
            </span>
          </h2>
          <div className="mx-auto mt-5 mb-5 h-px w-12 bg-white/15" aria-hidden="true" />
          <p className="text-base leading-relaxed text-slate-400 sm:text-[1.03rem] sm:leading-[1.78]">
            Chronological progression from early client builds in 2023 to current full stack and
            mobile product engineering.
          </p>
        </div>

        {/* Interactive Auto-Progressing Runway & Spotlight Stage (hover pauses, leave resumes) */}
        <div
          onPointerEnter={(event) => {
            if (event.pointerType !== "touch") {
              setIsHovered(true)
            }
          }}
          onPointerLeave={(event) => {
            if (event.pointerType !== "touch") {
              setIsHovered(false)
            }
          }}
          className="space-y-8"
        >
          {/* Horizontal Progress Runway */}
          <div data-runway-enter className="w-full pb-1">
            <div className="relative mx-auto w-full max-w-[1000px] px-1 pt-3 sm:px-2">
              <div className="relative h-10">
                <div
                  ref={trackRef}
                  style={{ left: `${edgeInsetPct}%`, right: `${edgeInsetPct}%` }}
                  className="absolute top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/[0.08]"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full opacity-25"
                    style={{
                      background:
                        "linear-gradient(90deg, #8B5CF6 0%, #22C55E 25%, #F59E0B 50%, #10B981 75%, #A855F7 100%)",
                    }}
                  />
                  <div
                    ref={beamRef}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full will-change-transform"
                    style={{
                      transformOrigin: "left center",
                      transform: "scaleX(0)",
                      background:
                        "linear-gradient(90deg, #9B22FA 0%, #5346FF 42%, #1296FF 78%, #38D6FF 100%)",
                    }}
                  />
                  <div
                    ref={wrapFadeRef}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full"
                    style={{
                      opacity: 0,
                      background:
                        "linear-gradient(90deg, #9B22FA 0%, #5346FF 42%, #1296FF 78%, #38D6FF 100%)",
                    }}
                  />
                </div>

                {/* Leading glowing spark orb */}
                <div
                  aria-hidden="true"
                  style={{ left: `${edgeInsetPct}%` }}
                  className="pointer-events-none absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
                >
                  <div
                    ref={orbRef}
                    className="flex size-6 items-center justify-center rounded-full border-2 border-solid bg-[#070b1a] shadow-[0_0_20px_rgba(56,214,255,0.68)] will-change-transform sm:size-7"
                    style={{ borderColor: accent.strong }}
                  >
                    <span className="size-1.5 rounded-full bg-[#38D6FF] sm:size-2" />
                  </div>
                </div>

                {/* Clickable Milestone Nodes */}
                <div
                  role="tablist"
                  aria-label="Career milestones"
                  style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
                  className="absolute inset-0 z-10 grid items-center"
                >
                  {milestones.map((milestone, index) => {
                    const isActive = index === activeIndex
                    const isReached = index <= activeIndex
                    const nodeAccent = milestoneLeftAccent(milestone)
                    return (
                      <button
                        key={milestone.id}
                        type="button"
                        role="tab"
                        id={`runway-tab-${milestone.id}`}
                        aria-selected={isActive}
                        aria-controls="experience-runway-panel"
                        aria-label={`${milestone.roadmapYear}: ${milestone.roleTitle}`}
                        onClick={() => seekMilestone(index)}
                        className="relative mx-auto flex size-7 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020106]"
                      >
                        <span
                          ref={(el) => {
                            rippleRefs.current[index] = el
                          }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-full border opacity-0"
                          style={{ borderColor: nodeAccent.strong }}
                        />
                        <span
                          aria-hidden="true"
                          className="size-2.5 rounded-full transition-colors duration-200"
                          style={{
                            backgroundColor: isReached
                              ? nodeAccent.strong
                              : "rgba(255,255,255,0.22)",
                          }}
                        />
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Year & short milestone labels under each node */}
              <div
                style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
                className="mt-2 grid gap-1 text-center sm:gap-2"
              >
                {milestones.map((milestone, index) => {
                  const isActive = index === activeIndex
                  return (
                    <button
                      key={milestone.id}
                      type="button"
                      onClick={() => seekMilestone(index)}
                      className="min-w-0 cursor-pointer rounded-lg px-0.5 py-1 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 sm:px-1"
                    >
                      <span
                        className={cn(
                          "block font-mono text-[11px] font-semibold tabular-nums transition-colors sm:text-xs",
                          isActive ? "text-white" : "text-slate-400/65 hover:text-slate-200",
                        )}
                      >
                        {milestone.roadmapYear}
                      </span>
                      <span
                        className={cn(
                          "block truncate text-[11px] transition-colors sm:text-xs",
                          isActive ? "text-slate-200" : "text-slate-500",
                        )}
                      >
                        {milestoneShortLabel(milestone)}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Spotlight Card with Exact Curved Masked Left Accent Border */}
          <div data-runway-enter className="mx-auto max-w-[1000px]">
            <article
              id="experience-runway-panel"
              role="tabpanel"
              aria-labelledby={`runway-tab-${active.id}`}
              className={cn(
                experienceCardClassName(milestoneCardTone(active)),
                "overflow-hidden !bg-[linear-gradient(155deg,rgba(11,15,34,0.97)_0%,rgba(6,9,22,0.98)_100%)] p-6 backdrop-blur-none sm:p-8",
              )}
            >
              {/* Curved masked left accent edge matching RoadmapNode screenshot */}
              <span
                aria-hidden="true"
                data-exp-left-accent
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "inherit",
                  padding: "1.5px 1.5px 1.5px 3.25px",
                  background: `linear-gradient(90deg, ${accent.strong} 0px, ${accent.strong} 5px, ${accent.mid} 13px, transparent 24px)`,
                  WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  maskComposite: "exclude",
                  pointerEvents: "none",
                  zIndex: 2,
                }}
              />

              {/* Zero-blur soft radial corner tint */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                  zIndex: 0,
                  background: `radial-gradient(280px circle at 0% 0%, ${accent.glow} 0%, transparent 70%)`,
                }}
              />

              <div className="relative z-[3] flex flex-col gap-5">
                <div className="flex gap-3 sm:gap-4">
                  <span
                    className={cn(statIconClassName(active.rim), "mt-0.5 size-11 shrink-0 rounded-xl sm:size-12")}
                    aria-hidden="true"
                  >
                    <ActiveIcon className="size-5" strokeWidth={2} />
                  </span>

                  <div className="min-w-0 flex-1 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-4">
                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-slate-400 uppercase">
                          {active.phase}
                        </p>
                        <h3
                          className="min-h-[1.25em] text-xl font-semibold tracking-tight text-white sm:text-2xl lg:text-[1.75rem]"
                          style={{ perspective: 700, contain: "layout style" }}
                        >
                          <span className="sr-only">{active.roleTitle}</span>
                          <span ref={roleCharsRef} key={active.id} aria-hidden="true">
                            {roleWords.map((word, wordIdx) => (
                              <span key={wordIdx} className="inline">
                                <span className="inline-block whitespace-nowrap">
                                  {word.chars.map((c) => (
                                    <span
                                      key={c.idx}
                                      data-rchar=""
                                      data-ridx={c.idx}
                                      className="inline-block"
                                      style={{ transformOrigin: "bottom center" }}
                                    >
                                      {c.ch}
                                    </span>
                                  ))}
                                </span>
                                {word.spaceAfter ? " " : null}
                              </span>
                            ))}
                          </span>
                        </h3>
                        <div className="pt-0.5">
                          <p className="text-sm text-slate-300">
                            {active.organizationUrl ? (
                              <Link
                                href={active.organizationUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex max-w-full items-center gap-1 break-words hover:text-white"
                              >
                                <span>{active.organization}</span>
                                <ExternalLink className="size-3.5 shrink-0 opacity-70" aria-hidden="true" />
                              </Link>
                            ) : (
                              <span>{active.organization}</span>
                            )}
                          </p>
                          {active.viaPlatform ? (
                            <p className="mt-0.5 text-xs text-amber-200/75">
                              Contract delivered via {active.viaPlatform}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      <span className="hidden font-mono text-2xl font-bold tracking-tight text-white/25 tabular-nums sm:inline sm:text-3xl">
                        {active.roadmapYear}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {active.isCurrent ? (
                        <span className="relative isolate inline-flex shrink-0 items-center gap-1.5 rounded-full border-0 glass-rim glass-rim-tag bg-emerald-500/12 px-2.5 py-1 text-[0.65rem] font-semibold tracking-wide text-emerald-300 uppercase">
                          <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]" />
                          Current
                        </span>
                      ) : null}
                      {active.kind === "client" ? (
                        <span className="relative isolate inline-flex shrink-0 rounded-full border-0 glass-rim glass-rim-tag bg-amber-500/12 px-2.5 py-1 text-[0.65rem] font-semibold tracking-wide text-amber-200/90 uppercase">
                          Confidential
                        </span>
                      ) : null}
                      <time
                        className="relative isolate inline-flex max-w-full items-center rounded-full border-0 glass-rim glass-rim-tag bg-[rgba(8,12,28,0.72)] px-2.5 py-1 text-[0.7rem] leading-snug text-slate-300"
                        dateTime={active.startDate}
                      >
                        {active.periodLabel}
                      </time>
                    </div>
                  </div>
                </div>

                <div ref={cardBodyRef} key={active.id} className="min-h-[148px] space-y-5">
                  <p className="max-w-2xl text-sm leading-[1.8] text-slate-300 sm:text-[0.96rem]">
                    {active.summary}
                  </p>

                  {active.outcomes && active.outcomes.length > 0 ? (
                    <ul className="space-y-2">
                      {active.outcomes.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2.5 text-sm leading-relaxed text-slate-400"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: accent.strong }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <ul
                    className="flex flex-wrap gap-2 pt-1"
                    aria-label={`Skills at ${active.organization}`}
                  >
                    {active.skills.map((skill, skillIndex) => (
                      <li key={skill} data-rpill="">
                        <span
                          className={cn(
                            experienceSkillPillClassName(skillIndex),
                            "backdrop-blur-none",
                          )}
                        >
                          <span>{skill}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Section CTAs */}
        <div data-runway-enter className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <CtaLink
            href="/experience"
            title="View Tayyab's complete full stack developer career roadmap and work history"
          >
            View full career roadmap
            <ArrowRight className="size-[1.05rem]" aria-hidden="true" />
          </CtaLink>
          <CtaLink
            href="/about"
            variant="secondary"
            title="Read Tayyab's full stack developer background and story"
          >
            About Tayyab
          </CtaLink>
        </div>
      </div>

      {/* Full milestone index present in SSR HTML for search engines and screen readers */}
      <div className="sr-only">
        {milestones.map((milestone) => (
          <div key={milestone.id}>
            <h3>
              {milestone.roadmapYear}: {milestone.roleTitle} at {milestone.organization}
            </h3>
            <p>{milestone.summary}</p>
            <ul>
              {milestone.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
