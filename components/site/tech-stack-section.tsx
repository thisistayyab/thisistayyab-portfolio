"use client"

import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { useState } from "react"

import { IOS_TAP_SPRING } from "@/components/site/ios-glass"
import {
  activePillSurfaceClassName,
  techPanelClassName,
  techTabInactiveClassName,
} from "@/components/site/site-styles"
import { TechSphereGraph } from "@/components/site/tech-sphere-graph"
import { TechIcon } from "@/components/site/tech-stack-icons"
import {
  techStackCategories,
  techStackFlat,
  type TechStackCategory,
} from "@/lib/data/tech-stack"
import { cn } from "@/lib/utils"

const categoryHeadingColors: Record<TechStackCategory["rim"], string> = {
  violet: "text-violet-300",
  blue: "text-cyan-300",
  purple: "text-purple-300",
  pink: "text-fuchsia-300",
}

type TechStackSectionProps = {
  className?: string
}

export function TechStackSection({ className }: TechStackSectionProps) {
  const [activeId, setActiveId] = useState(techStackCategories[0].id)
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)
  const reducedMotion = useReducedMotion()

  const activeIndex = Math.max(
    0,
    techStackCategories.findIndex((c) => c.id === activeId),
  )
  const active = techStackCategories[activeIndex] ?? techStackCategories[0]

  const handleSelectCategory = (nextId: string) => {
    if (nextId !== activeId) {
      setActiveId(nextId)
    }
  }

  return (
    <section
      id="tech-stack"
      className={cn(
        "relative mx-auto max-w-[1200px] scroll-mt-28 px-5 py-12 sm:px-6 sm:py-16 lg:scroll-mt-32 lg:px-4",
        className,
      )}
      aria-labelledby="home-tech-stack-heading"
    >
      <div
        className="pointer-events-none absolute -left-16 top-1/3 h-52 w-52 rounded-full bg-violet-600/10 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative z-[2]">
        <div className="mx-auto mb-6 max-w-2xl text-center sm:mb-8">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-blue-300/70 uppercase">
            Tech stack
          </p>
          <h2
            id="home-tech-stack-heading"
            className="text-[clamp(1.75rem,4.5vw,2.5rem)] leading-[1.15] font-bold tracking-tight text-white"
          >
            Technologies I{" "}
            <span className="whitespace-nowrap text-glass-gradient">
              build with
            </span>
          </h2>
          <div className="mx-auto mt-4 mb-4 h-px w-12 bg-white/10" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
            Interactive 3D view across web, mobile (React Native &amp; Expo), backend APIs,
            databases, cloud DevOps, and AI.
          </p>
        </div>

        <div className={cn(techPanelClassName(active.rim), "p-4 sm:p-6 lg:p-7")}>
          <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-7">
            <div className="lg:col-span-5">
              <TechSphereGraph
                activeCategoryId={activeId}
                highlightedSkill={hoveredSkill}
                onSelectCategory={handleSelectCategory}
                onHoverSkill={setHoveredSkill}
              />
            </div>

            <div className="flex min-w-0 flex-col lg:col-span-7">
              <div
                className="mb-4 flex flex-wrap gap-1.5 sm:gap-2"
                role="tablist"
                aria-label="Technology categories"
              >
                {techStackCategories.map((category, index) => {
                  const isActive = category.id === activeId
                  return (
                    <motion.button
                      key={category.id}
                      type="button"
                      role="tab"
                      id={`tech-tab-${category.id}`}
                      aria-selected={isActive}
                      aria-controls={`tech-panel-${category.id}`}
                      onClick={() => handleSelectCategory(category.id)}
                      whileTap={reducedMotion ? undefined : { scale: 0.94 }}
                      transition={IOS_TAP_SPRING}
                      className={cn(
                        "relative isolate shrink-0 cursor-pointer rounded-full border-0 px-3 py-1.5 text-xs font-semibold tracking-wide sm:px-3.5 sm:py-2 sm:text-[0.8rem]",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020106]",
                        isActive ? activePillSurfaceClassName : techTabInactiveClassName(index),
                      )}
                    >
                      <span className="sm:hidden">{category.shortLabel}</span>
                      <span className="hidden sm:inline">{category.label}</span>
                    </motion.button>
                  )
                })}
              </div>

              <div className="mb-3 flex items-center justify-between gap-3">
                <h3
                  className={cn(
                    "text-xs font-semibold tracking-[0.14em] uppercase",
                    categoryHeadingColors[active.rim],
                  )}
                >
                  {active.label}
                </h3>
                <span className="text-[0.7rem] font-medium text-slate-400">
                  {active.items.length} technologies
                </span>
              </div>

              <div className="min-h-[120px] sm:min-h-[136px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.ul
                    key={active.id}
                    role="tabpanel"
                    id={`tech-panel-${active.id}`}
                    aria-labelledby={`tech-tab-${active.id}`}
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.18,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex list-none flex-wrap gap-2"
                  >
                    {active.items.map((item) => {
                      const isHighlighted = hoveredSkill === item.name
                      return (
                        <li key={item.name} className="list-none">
                          <span
                            onMouseEnter={() => setHoveredSkill(item.name)}
                            onMouseLeave={() => setHoveredSkill(null)}
                            className={cn(
                              "relative isolate inline-flex items-center gap-2 rounded-xl border-0 glass-rim glass-rim-tag px-3 py-2 text-xs font-medium transition-colors duration-200 sm:text-[0.82rem]",
                              isHighlighted
                                ? "bg-[rgba(24,32,68,0.96)] text-white ring-1 ring-white/25"
                                : "bg-[rgba(8,12,28,0.78)] text-slate-100 hover:bg-[rgba(16,22,46,0.92)] hover:text-white",
                            )}
                          >
                            <TechIcon item={item} size={17} />
                            <span>{item.name}</span>
                          </span>
                        </li>
                      )
                    })}
                  </motion.ul>
                </AnimatePresence>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-3.5 text-[0.72rem] text-slate-400">
                <span>
                  {techStackFlat.length} technologies across {techStackCategories.length} domains
                </span>
                <span>Drag 3D graph or select a category</span>
              </div>
            </div>
          </div>
        </div>

        <div className="sr-only">
          {techStackCategories.map((category) => (
            <div key={category.id}>
              <h3>{category.label}</h3>
              <ul>
                {category.items.map((item) => (
                  <li key={item.name}>{item.name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
