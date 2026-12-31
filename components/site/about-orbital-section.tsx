"use client"

import { ArrowRight } from "lucide-react"
import {
  type MouseEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react"

import { CtaLink } from "@/components/site/cta-link"
import { IosGlassRim } from "@/components/site/ios-glass"
import {
  activePillSurfaceClassName,
  techTabInactiveClassName,
} from "@/components/site/site-styles"
import { cn } from "@/lib/utils"

type HeadlinePart = {
  readonly text: string
  readonly grad: boolean
}

type AboutDialChapter = {
  readonly id: string
  readonly tabLabel: string
  readonly indexLabel: string
  readonly stepNum: string
  readonly chapterLabel: string
  readonly metric: string
  readonly metricSub: string
  readonly headlineParts: readonly HeadlinePart[]
  readonly body: string
  readonly pills: readonly string[]
}

const DIAL_RADIUS = 112
const QUADRANT_DURATION_MS = 4200
const FULL_CYCLE_MS = QUADRANT_DURATION_MS * 4

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect

const ABOUT_DIAL_CHAPTERS: readonly AboutDialChapter[] = [
  {
    id: "engineering",
    tabLabel: "Engineering",
    indexLabel: "01 / 04",
    stepNum: "01",
    chapterLabel: "Full Stack Delivery",
    metric: "3+",
    metricSub: "Years shipping code",
    headlineParts: [
      { text: "End-to-end systems ", grad: false },
      { text: "built to hold up", grad: true },
      { text: ".", grad: false },
    ],
    body: "Over the past 3+ years I have taken web and mobile ideas from schema modeling and API design through polished, accessible interfaces and production deployments. Clean boundaries keep features easy to extend long after launch.",
    pills: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    id: "algorithms",
    tabLabel: "Algorithms",
    indexLabel: "02 / 04",
    stepNum: "02",
    chapterLabel: "Algorithmic Depth",
    metric: "1,150+",
    metricSub: "LeetCode solved (C++)",
    headlineParts: [
      { text: "Fast decisions backed by ", grad: false },
      { text: "strong fundamentals", grad: true },
      { text: ".", grad: false },
    ],
    body: "Solving 1,150+ LeetCode problems in C++ sharpens how I analyze bottlenecks, structure memory-friendly data flows, and write predictable backend logic that avoids subtle race conditions or slow queries.",
    pills: ["C++", "Algorithms", "Query Tuning", "Edge Cases"],
  },
  {
    id: "mobile-web",
    tabLabel: "Mobile & Web",
    indexLabel: "03 / 04",
    stepNum: "03",
    chapterLabel: "Mobile & Realtime",
    metric: "Web+App",
    metricSub: "Unified product craft",
    headlineParts: [
      { text: "Interfaces tuned for ", grad: false },
      { text: "phones and desktop", grad: true },
      { text: ".", grad: false },
    ],
    body: "Whether building a responsive Next.js web application or a React Native (Expo) mobile app with local SQLite persistence, I focus on crisp touch feedback, offline resilience, and steady 60fps interactions.",
    pills: ["React Native", "Expo", "SQLite", "WebRTC"],
  },
  {
    id: "global",
    tabLabel: "Global",
    indexLabel: "04 / 04",
    stepNum: "04",
    chapterLabel: "Foundation & Reach",
    metric: "UTC+5",
    metricSub: "Faisalabad · Remote",
    headlineParts: [
      { text: "CS grounding with ", grad: false },
      { text: "remote reliability", grad: true },
      { text: ".", grad: false },
    ],
    body: "Based in Faisalabad, Pakistan, combining a Computer Science foundation from Riphah International University with remote collaboration across US, UK, EU, and Gulf time zones. Clear written updates, clean pull requests, and realistic estimates come standard.",
    pills: ["Faisalabad, PK", "Riphah CS", "Remote Worldwide", "Async Updates"],
  },
] as const

const DIAL_TICKS = Array.from({ length: 60 }, (_, i) => {
  const rad = ((i * 6) * Math.PI) / 180
  const isMajor = i % 15 === 0
  const isMid = i % 5 === 0
  const outerR = 138
  const innerR = isMajor ? 124 : isMid ? 129 : 133
  return {
    id: i,
    x1: Number((150 + Math.cos(rad) * innerR).toFixed(2)),
    y1: Number((150 + Math.sin(rad) * innerR).toFixed(2)),
    x2: Number((150 + Math.cos(rad) * outerR).toFixed(2)),
    y2: Number((150 + Math.sin(rad) * outerR).toFixed(2)),
    stroke: isMajor
      ? "rgba(255, 255, 255, 0.58)"
      : isMid
        ? "rgba(255, 255, 255, 0.28)"
        : "rgba(255, 255, 255, 0.12)",
    strokeWidth: isMajor ? 2 : 1.1,
  }
})

type KineticChar = {
  readonly ch: string
  readonly grad: boolean
  readonly globalIdx: number
  readonly gradIdx: number
}

type KineticWord = {
  readonly chars: readonly KineticChar[]
  readonly spaceAfter: boolean
}

function buildKineticHeadline(parts: readonly HeadlinePart[]) {
  const words: { chars: KineticChar[]; spaceAfter: boolean }[] = []
  let current: KineticChar[] = []
  let globalIdx = 0
  let gradIdx = 0

  for (const part of parts) {
    for (const ch of part.text) {
      if (ch === " ") {
        if (current.length > 0) {
          words.push({ chars: current, spaceAfter: true })
          current = []
        }
        globalIdx += 1
        if (part.grad) {
          gradIdx += 1
        }
        continue
      }

      current.push({
        ch,
        grad: part.grad,
        globalIdx,
        gradIdx: part.grad ? gradIdx : 0,
      })
      globalIdx += 1
      if (part.grad) {
        gradIdx += 1
      }
    }
  }

  if (current.length > 0) {
    words.push({ chars: current, spaceAfter: false })
  }

  return {
    words: words as readonly KineticWord[],
    gradTotal: gradIdx,
    plainText: parts.map((part) => part.text).join(""),
  }
}

const DIAL_HEADLINE_TOKENS = ABOUT_DIAL_CHAPTERS.map((chapter) =>
  buildKineticHeadline(chapter.headlineParts),
)

export function AboutOrbitalSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headlineCharsRef = useRef<HTMLSpanElement>(null)
  const chapterLabelRef = useRef<HTMLSpanElement>(null)
  const storyBodyRef = useRef<HTMLDivElement>(null)
  const readoutRef = useRef<HTMLDivElement>(null)
  const rightHalfRef = useRef<HTMLDivElement>(null)
  const leftHalfRef = useRef<HTMLDivElement>(null)
  const dotLayerRef = useRef<HTMLDivElement>(null)
  const wrapFadeRef = useRef<SVGCircleElement>(null)
  const loaderAnimsRef = useRef<Animation[]>([])
  const dotAnimRef = useRef<Animation | null>(null)
  const shouldRunRef = useRef(false)

  const [activeIndex, setActiveIndex] = useState(0)
  const [playNonce, setPlayNonce] = useState(0)
  const [hasEnteredOnce, setHasEnteredOnce] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isTabVisible, setIsTabVisible] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)

  const active = ABOUT_DIAL_CHAPTERS[activeIndex] ?? ABOUT_DIAL_CHAPTERS[0]
  const headline = DIAL_HEADLINE_TOKENS[activeIndex] ?? DIAL_HEADLINE_TOKENS[0]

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

  useEffect(() => {
    if (hasEnteredOnce && !reducedMotion) {
      setPlayNonce((prev) => (prev === 0 ? 1 : prev))
    }
  }, [hasEnteredOnce, reducedMotion])

  // Native compositor-thread WAAPI for headline flip + chapter label/story/readout transitions
  useIsomorphicLayoutEffect(() => {
    if (playNonce === 0 || reducedMotion) {
      return
    }

    const animations: Animation[] = []
    const container = headlineCharsRef.current
    if (container) {
      const chars = container.querySelectorAll<HTMLElement>("[data-kchar]")
      chars.forEach((el) => {
        const idx = Number(el.dataset.kidx ?? "0")
        animations.push(
          el.animate(
            [
              { opacity: 0, transform: "translate3d(0, 18px, 0) rotateX(-72deg)" },
              { opacity: 1, transform: "translate3d(0, 0, 0) rotateX(0deg)" },
            ],
            {
              duration: 500,
              delay: idx * 16,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "backwards",
            },
          ),
        )
      })
    }

    const subtleTargets = [
      chapterLabelRef.current,
      storyBodyRef.current,
      readoutRef.current,
    ]
    subtleTargets.forEach((target) => {
      if (!target) return
      animations.push(
        target.animate(
          [
            { opacity: 0, transform: "translate3d(0, 6px, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
          ],
          {
            duration: 240,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "backwards",
          },
        ),
      )
    })

    return () => {
      animations.forEach((anim) => anim.cancel())
    }
  }, [activeIndex, playNonce, reducedMotion])

  // Continuous 360° GPU-composited loader: created once, never restarted at quadrant boundaries
  useEffect(() => {
    const rightEl = rightHalfRef.current
    const leftEl = leftHalfRef.current
    const dotEl = dotLayerRef.current
    if (!rightEl || !leftEl || !dotEl) return

    if (reducedMotion) {
      rightEl.style.transform = "rotate(180deg)"
      leftEl.style.transform = "rotate(180deg)"
      dotEl.style.transform = `rotate(${activeIndex * 90}deg)`
      loaderAnimsRef.current = []
      dotAnimRef.current = null
      return
    }

    const baseOptions: KeyframeAnimationOptions = {
      duration: FULL_CYCLE_MS,
      iterations: Infinity,
      easing: "linear",
    }

    const rightAnim = rightEl.animate(
      [
        { transform: "rotate(0deg)", offset: 0 },
        { transform: "rotate(180deg)", offset: 0.5 },
        { transform: "rotate(180deg)", offset: 1 },
      ],
      baseOptions,
    )
    const leftAnim = leftEl.animate(
      [
        { transform: "rotate(0deg)", offset: 0 },
        { transform: "rotate(0deg)", offset: 0.5 },
        { transform: "rotate(180deg)", offset: 1 },
      ],
      baseOptions,
    )
    const dotAnim = dotEl.animate(
      [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
      baseOptions,
    )

    loaderAnimsRef.current = [rightAnim, leftAnim, dotAnim]
    dotAnimRef.current = dotAnim

    if (!shouldRunRef.current) {
      rightAnim.pause()
      leftAnim.pause()
      dotAnim.pause()
    }

    return () => {
      rightAnim.cancel()
      leftAnim.cancel()
      dotAnim.cancel()
      loaderAnimsRef.current = []
      dotAnimRef.current = null
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion])

  // Sync play/pause and boundary-advance timer directly to the continuous GPU clock
  useEffect(() => {
    if (reducedMotion) {
      if (dotLayerRef.current) {
        dotLayerRef.current.style.transform = `rotate(${activeIndex * 90}deg)`
      }
      return
    }

    const anims = loaderAnimsRef.current
    const dotAnim = dotAnimRef.current
    if (anims.length === 0 || !dotAnim) {
      return
    }

    if (!isInView || isHovered || !isTabVisible) {
      anims.forEach((anim) => {
        if (anim.playState === "running") {
          anim.pause()
        }
      })
      return
    }

    anims.forEach((anim) => {
      if (anim.playState === "paused") {
        anim.play()
      }
    })

    const rawTime = typeof dotAnim.currentTime === "number" ? dotAnim.currentTime : 0
    const cycleMs = ((rawTime % FULL_CYCLE_MS) + FULL_CYCLE_MS) % FULL_CYCLE_MS
    const expectedStart = activeIndex * QUADRANT_DURATION_MS
    const ahead = (((cycleMs - expectedStart) % FULL_CYCLE_MS) + FULL_CYCLE_MS) % FULL_CYCLE_MS
    const msUntilBoundary =
      ahead > QUADRANT_DURATION_MS * 3
        ? QUADRANT_DURATION_MS + (FULL_CYCLE_MS - ahead)
        : Math.max(16, QUADRANT_DURATION_MS - ahead)

    const timer = window.setTimeout(() => {
      const nextIdx = (activeIndex + 1) % ABOUT_DIAL_CHAPTERS.length
      if (activeIndex === ABOUT_DIAL_CHAPTERS.length - 1 && nextIdx === 0) {
        wrapFadeRef.current?.animate(
          [{ opacity: 0.85 }, { opacity: 0 }],
          { duration: 420, easing: "ease-out" },
        )
      }
      setActiveIndex(nextIdx)
      setPlayNonce((prev) => prev + 1)
    }, msUntilBoundary)

    return () => {
      window.clearTimeout(timer)
    }
  }, [isInView, isHovered, isTabVisible, reducedMotion, activeIndex])

  const selectQuadrant = useCallback(
    (nextIdx: number) => {
      if (nextIdx === activeIndex) {
        return
      }
      if (reducedMotion) {
        if (dotLayerRef.current) {
          dotLayerRef.current.style.transform = `rotate(${nextIdx * 90}deg)`
        }
      } else {
        const seekMs = nextIdx * QUADRANT_DURATION_MS
        loaderAnimsRef.current.forEach((anim) => {
          anim.currentTime = seekMs
        })
      }
      setActiveIndex(nextIdx)
      setPlayNonce((prev) => prev + 1)
    },
    [activeIndex, reducedMotion],
  )

  const handleDialClick = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      const rect = event.currentTarget.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const deg = ((Math.atan2(event.clientY - cy, event.clientX - cx) * 180) / Math.PI + 450) % 360
      const quadrant = Math.floor(deg / 90) % ABOUT_DIAL_CHAPTERS.length
      selectQuadrant(quadrant)
    },
    [selectQuadrant],
  )

  const handleTabHover = useCallback(
    (event: PointerEvent<HTMLButtonElement>, idx: number) => {
      if (event.pointerType === "touch" || idx === activeIndex) {
        return
      }
      selectQuadrant(idx)
    },
    [activeIndex, selectQuadrant],
  )

  const gradientMetrics = useMemo(() => headline.gradTotal, [headline.gradTotal])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative mx-auto w-full max-w-[1200px] scroll-mt-28 px-5 py-20 sm:px-6 sm:py-24 lg:scroll-mt-32 lg:px-4"
      aria-labelledby="home-about-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(14, 165, 233, 0.14) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 bottom-1/4 h-80 w-80 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(139, 92, 246, 0.14) 0%, transparent 70%)",
        }}
      />

      <div
        className="relative z-[2] grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14"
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
      >
        {/* Left: Editorial Copy & Compositor-Thread 3D Character-Flip Headline */}
        <div
          id="about-dial-panel"
          role="tabpanel"
          aria-labelledby={`about-dial-tab-${active.id}`}
          className="flex min-w-0 flex-col space-y-6 lg:col-span-7"
        >
          <div className="space-y-4">
            {/* Unified Sculpted Glass Capsule Eyebrow */}
            <div className="relative isolate inline-flex max-w-full items-center gap-2.5 rounded-full bg-[rgba(6,9,26,0.88)] py-1.5 pl-1.5 pr-4 shadow-[0_8px_24px_rgba(0,0,0,0.44)] glass-rim glass-rim-badge [&>*]:relative [&>*]:z-[1]">
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.06] px-2.5 py-1">
                <span
                  className="size-1.5 rounded-full bg-[linear-gradient(135deg,#B82DFB_0%,#4F7EFF_55%,#12DCFF_100%)] shadow-[0_0_8px_rgba(56,214,255,0.68)]"
                  aria-hidden="true"
                />
                <span className="text-[11px] font-semibold tracking-[0.14em] text-white/95 uppercase">
                  About
                </span>
              </span>
              <span className="h-3.5 w-px shrink-0 bg-white/15" aria-hidden="true" />
              <span
                ref={chapterLabelRef}
                key={active.id}
                className="flex min-w-0 items-center gap-2"
              >
                <span className="text-xs font-bold tabular-nums text-glass-gradient">
                  {active.stepNum}
                </span>
                <span className="truncate text-xs font-medium tracking-[0.015em] text-slate-200">
                  {active.chapterLabel}
                </span>
              </span>
            </div>

            <h2
              id="home-about-heading"
              className="min-h-[2.26em] text-[clamp(1.85rem,4vw,2.9rem)] leading-[1.13] font-bold tracking-tight text-white"
              style={{ perspective: 700, contain: "layout style" }}
            >
              <span className="sr-only">{headline.plainText}</span>
              <span ref={headlineCharsRef} key={active.id} aria-hidden="true">
                {headline.words.map((word, wordIdx) => (
                  <span key={wordIdx} className="inline">
                    <span className="inline-block whitespace-nowrap">
                      {word.chars.map((charItem) => {
                        const gradPct =
                          gradientMetrics > 1
                            ? (charItem.gradIdx / (gradientMetrics - 1)) * 100
                            : 0
                        return (
                          <span
                            key={charItem.globalIdx}
                            data-kchar=""
                            data-kidx={charItem.globalIdx}
                            className={cn(
                              "inline-block",
                              charItem.grad && "text-glass-gradient",
                            )}
                            style={{
                              transformOrigin: "bottom center",
                              ...(charItem.grad
                                ? {
                                    backgroundSize: `${gradientMetrics * 100}% 100%`,
                                    backgroundPosition: `${gradPct.toFixed(2)}% 0%`,
                                  }
                                : undefined),
                            }}
                          >
                            {charItem.ch}
                          </span>
                        )
                      })}
                    </span>
                    {word.spaceAfter ? " " : null}
                  </span>
                ))}
              </span>
            </h2>
          </div>

          <div className="min-h-[156px] sm:min-h-[168px]">
            <div ref={storyBodyRef} key={active.id} className="space-y-5">
              <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-[1rem] sm:leading-[1.8]">
                {active.body}
              </p>

              <ul
                className="flex list-none flex-wrap gap-2 p-0"
                aria-label={`${active.tabLabel} highlights`}
              >
                {active.pills.map((pill) => (
                  <li key={pill} className="list-none">
                    <span className="relative isolate inline-flex items-center rounded-full border-0 bg-[rgba(8,12,28,0.82)] px-3 py-1.5 text-xs font-medium text-slate-200 glass-rim glass-rim-tag [&>*]:relative [&>*]:z-[1]">
                      {pill}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <CtaLink
              href="/about"
              title="Read Tayyab's full professional background and achievements"
            >
              Learn more about Tayyab
              <ArrowRight className="size-[1.05rem]" aria-hidden="true" />
            </CtaLink>
          </div>
        </div>

        {/* Right: Floating Precision Orbital Dial with GPU-Composited Quadrant Loader */}
        <div className="flex flex-col items-center gap-6 lg:col-span-5">
          <div
            onClick={handleDialClick}
            className="relative flex size-[268px] cursor-pointer items-center justify-center rounded-full select-none sm:size-[316px]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-12 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(139, 92, 246, 0.18) 0%, rgba(27, 168, 255, 0.1) 42%, transparent 72%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full shadow-[0_24px_64px_rgba(0,0,0,0.68)]"
              style={{
                background:
                  "radial-gradient(circle at 50% 35%, rgba(255, 255, 255, 0.06), rgba(8, 12, 26, 0.94) 68%)",
              }}
            >
              <IosGlassRim variant="capsule" />
            </div>

            {/* Static base ring, full 360° dark tinted back-track & 60 tick marks */}
            <svg
              viewBox="0 0 300 300"
              className="pointer-events-none absolute inset-0 z-10 size-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="about-dial-track-grad"
                  gradientUnits="userSpaceOnUse"
                  x1="150"
                  y1="38"
                  x2="150"
                  y2="262"
                >
                  <stop offset="0%" stopColor="#9B22FA" />
                  <stop offset="35%" stopColor="#5346FF" />
                  <stop offset="70%" stopColor="#1296FF" />
                  <stop offset="100%" stopColor="#1BA8FF" />
                </linearGradient>
              </defs>
              <circle
                cx="150"
                cy="150"
                r={DIAL_RADIUS}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="5"
              />
              <circle
                cx="150"
                cy="150"
                r={DIAL_RADIUS}
                fill="none"
                stroke="url(#about-dial-track-grad)"
                strokeOpacity={0.26}
                strokeWidth={6}
              />
              <circle
                cx="150"
                cy="150"
                r="94"
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="1"
              />
              <g>
                {DIAL_TICKS.map((tick) => (
                  <line
                    key={tick.id}
                    x1={tick.x1}
                    y1={tick.y1}
                    x2={tick.x2}
                    y2={tick.y2}
                    stroke={tick.stroke}
                    strokeWidth={tick.strokeWidth}
                    strokeLinecap="round"
                  />
                ))}
              </g>
            </svg>

            {/* Continuous 360° two-semicircle GPU-composited loader (zero restart/jerk) */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[11]">
              {/* Right half clip (12:00 -> 6:00 / Q1 & Q2) */}
              <div className="absolute top-0 right-0 h-full w-1/2 overflow-hidden">
                <div
                  ref={rightHalfRef}
                  className="absolute top-0 right-0 h-full w-[200%] will-change-transform"
                  style={{ transformOrigin: "50% 50%" }}
                >
                  <svg viewBox="0 0 300 300" className="size-full">
                    <defs>
                      <linearGradient
                        id="about-dial-right-grad"
                        gradientUnits="userSpaceOnUse"
                        x1="150"
                        y1="262"
                        x2="150"
                        y2="38"
                      >
                        <stop offset="0%" stopColor="#9B22FA" />
                        <stop offset="35%" stopColor="#5346FF" />
                        <stop offset="70%" stopColor="#1296FF" />
                        <stop offset="100%" stopColor="#1BA8FF" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 150 262 A 112 112 0 0 1 150 38"
                      fill="none"
                      stroke="url(#about-dial-right-grad)"
                      strokeWidth={6}
                      strokeLinecap="butt"
                    />
                  </svg>
                </div>
              </div>

              {/* Left half clip (6:00 -> 12:00 / Q3 & Q4) */}
              <div className="absolute top-0 left-0 h-full w-1/2 overflow-hidden">
                <div
                  ref={leftHalfRef}
                  className="absolute top-0 left-0 h-full w-[200%] will-change-transform"
                  style={{ transformOrigin: "50% 50%" }}
                >
                  <svg viewBox="0 0 300 300" className="size-full">
                    <defs>
                      <linearGradient
                        id="about-dial-left-grad"
                        gradientUnits="userSpaceOnUse"
                        x1="150"
                        y1="150"
                        x2="262"
                        y2="150"
                      >
                        <stop offset="0%" stopColor="#1BA8FF" />
                        <stop offset="100%" stopColor="#5346FF" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 150 38 A 112 112 0 0 1 150 262"
                      fill="none"
                      stroke="url(#about-dial-left-grad)"
                      strokeWidth={6}
                      strokeLinecap="butt"
                    />
                  </svg>
                </div>
              </div>

              {/* Smooth full-circle dissolve ring on Q4 -> Q1 wrap */}
              <svg viewBox="0 0 300 300" className="absolute inset-0 size-full">
                <circle
                  ref={wrapFadeRef}
                  cx="150"
                  cy="150"
                  r={DIAL_RADIUS}
                  fill="none"
                  stroke="url(#about-dial-track-grad)"
                  strokeWidth={6}
                  style={{ opacity: 0 }}
                />
              </svg>

              {/* Continuous orbiting glowing spark dot riding the loader tip */}
              <div
                ref={dotLayerRef}
                className="absolute inset-0 z-[12] will-change-transform"
                style={{ transformOrigin: "50% 50%" }}
              >
                <span className="absolute left-1/2 top-[12.6667%] flex size-[18px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#1BA8FF]/25">
                  <span className="size-[9px] rounded-full bg-[#38D6FF] shadow-[0_0_10px_rgba(56,214,255,0.85)]" />
                </span>
              </div>
            </div>

            {/* Center metric readout */}
            <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-8 text-center">
              <div
                ref={readoutRef}
                key={active.id}
                className="flex flex-col items-center"
              >
                <span className="font-mono text-xs tracking-[0.18em] text-slate-400 uppercase tabular-nums">
                  {active.indexLabel}
                </span>
                <span className="mt-1 text-4xl font-semibold tracking-tight text-white tabular-nums sm:text-[42px]">
                  {active.metric}
                </span>
                <span className="mt-1 text-xs text-slate-300">{active.metricSub}</span>
              </div>
            </div>
          </div>

          {/* Quadrant selector pills */}
          <div
            className="grid w-full max-w-[420px] grid-cols-2 gap-2 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center"
            role="tablist"
            aria-label="About profile quadrants"
          >
            {ABOUT_DIAL_CHAPTERS.map((chapter, index) => {
              const isActive = index === activeIndex
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  id={`about-dial-tab-${chapter.id}`}
                  aria-selected={isActive}
                  aria-controls="about-dial-panel"
                  onClick={() => selectQuadrant(index)}
                  onPointerEnter={(event) => handleTabHover(event, index)}
                  className={cn(
                    "relative isolate cursor-pointer rounded-full border-0 px-3 py-2 text-xs font-medium whitespace-nowrap transition-transform duration-150 ease-out active:scale-[0.95]",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020106]",
                    isActive ? activePillSurfaceClassName : techTabInactiveClassName(index),
                  )}
                >
                  {chapter.tabLabel}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Full chapter content present in SSR HTML for search engines and screen readers */}
      <div className="sr-only">
        {ABOUT_DIAL_CHAPTERS.map((chapter, idx) => (
          <div key={chapter.id}>
            <h3>{DIAL_HEADLINE_TOKENS[idx]?.plainText}</h3>
            <p>{chapter.body}</p>
            <ul>
              {chapter.pills.map((pill) => (
                <li key={pill}>{pill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
