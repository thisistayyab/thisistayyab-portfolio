"use client"

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Code2, Globe, Rocket, Star, type LucideIcon } from "lucide-react"
import { useEffect, useRef } from "react"

import {
  type GlassRim,
  statIconClassName,
  statsBarClassName,
} from "@/components/site/site-styles"
import { cn } from "@/lib/utils"

gsap.registerPlugin(ScrollTrigger)

export type HeroStatIconKey = "star" | "rocket" | "code" | "globe"

export type HeroStatItem = {
  icon: HeroStatIconKey
  target: number
  suffix?: string
  label: string
  tone: GlassRim
}

const STAT_ICONS: Record<HeroStatIconKey, LucideIcon> = {
  star: Star,
  rocket: Rocket,
  code: Code2,
  globe: Globe,
}

export function HeroStatsBar({ stats }: { stats: readonly HeroStatItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-stat-item]")
      const icons = gsap.utils.toArray<HTMLElement>("[data-stat-icon]")
      const values = gsap.utils.toArray<HTMLElement>("[data-stat-value]")

      let activeTl: gsap.core.Timeline | null = null
      let playedInCycle = false

      const resetForNextEntry = () => {
        activeTl?.kill()
        activeTl = null
        playedInCycle = false

        values.forEach((el) => {
          const suffix = el.dataset.suffix ?? ""
          el.textContent = `0${suffix}`
        })
        gsap.set(items, { y: 12, opacity: 0 })
        gsap.set(icons, { scale: 0.88 })
      }

      const playStatsAnimation = () => {
        activeTl?.kill()
        playedInCycle = true

        values.forEach((el) => {
          const suffix = el.dataset.suffix ?? ""
          el.textContent = `0${suffix}`
        })

        const tl = gsap.timeline()
        activeTl = tl

        tl.fromTo(
          items,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power3.out",
            overwrite: "auto",
          },
          0,
        )

        tl.fromTo(
          icons,
          { scale: 0.88 },
          {
            scale: 1,
            duration: 0.52,
            ease: "power3.out",
            overwrite: "auto",
          },
          0,
        )

        values.forEach((el) => {
          const target = Number(el.dataset.target ?? "0")
          const suffix = el.dataset.suffix ?? ""
          const counter = { val: 0 }

          tl.to(
            counter,
            {
              val: target,
              duration: 0.78,
              ease: "power2.out",
              onUpdate: () => {
                el.textContent = `${Math.round(counter.val)}${suffix}`
              },
              onComplete: () => {
                el.textContent = `${target}${suffix}`
              },
            },
            0,
          )
        })
      }

      const trigger = ScrollTrigger.create({
        trigger: container,
        start: "top 92%",
        end: "bottom 8%",
        onEnter: playStatsAnimation,
        onEnterBack: playStatsAnimation,
        onLeave: resetForNextEntry,
        onLeaveBack: resetForNextEntry,
      })

      if (trigger.isActive && !playedInCycle) {
        playStatsAnimation()
      }
    }, containerRef)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <div ref={containerRef} className={statsBarClassName}>
      <div
        className="grid grid-cols-2 lg:grid-cols-4"
        aria-label="Professional highlights"
      >
        {stats.map(({ icon, target, suffix = "", label, tone }, index) => {
          const Icon = STAT_ICONS[icon]
          const finalText = `${target}${suffix}`

          return (
            <div
              key={label}
              data-stat-item
              className={cn(
                "relative flex items-center justify-start gap-3.5 px-4 py-4 sm:px-6 lg:justify-center lg:px-5 lg:py-5 will-change-transform",
                index < 2 && "max-lg:border-b max-lg:border-white/[0.07]",
                index % 2 === 0 && "max-lg:border-r max-lg:border-white/[0.07]",
              )}
            >
              <span
                data-stat-icon
                className={cn(statIconClassName(tone), "will-change-transform")}
                aria-hidden="true"
              >
                <Icon
                  className="relative z-[1] size-5 sm:size-[1.35rem]"
                  strokeWidth={1.9}
                />
              </span>
              <div className="flex min-w-0 flex-col gap-[0.2rem]">
                <p className="m-0 text-[clamp(1.35rem,3.2vw,1.65rem)] leading-[1.05] font-bold tabular-nums text-white">
                  <span className="sr-only">{finalText}</span>
                  <span
                    aria-hidden="true"
                    data-stat-value
                    data-target={target}
                    data-suffix={suffix}
                  >
                    {finalText}
                  </span>
                </p>
                <p className="m-0 text-[clamp(0.72rem,2vw,0.82rem)] leading-[1.35] text-slate-300/85">
                  {label}
                </p>
              </div>
              {index < stats.length - 1 ? (
                <span
                  className="pointer-events-none absolute top-1/2 right-0 hidden h-10 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-white/20 to-transparent lg:block"
                  aria-hidden="true"
                />
              ) : null}
            </div>
          )
        })}
      </div>
    </div>
  )
}
