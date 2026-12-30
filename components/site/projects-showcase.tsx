"use client"

import {
  motion,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"
import { type CSSProperties, useRef, useState } from "react"

import type { PortfolioProject } from "@/components/site/project-card"
import { ProjectCard } from "@/components/site/project-card"
import { ProjectDetailModal } from "@/components/site/project-detail-modal"
import { ProjectPreviewLightbox } from "@/components/site/project-preview-lightbox"
import { cn } from "@/lib/utils"

type ProjectsShowcaseProps = {
  projects: PortfolioProject[]
  listLabel?: string
  stackOffset?: "default" | "below-header"
}

type StackedProjectSlotProps = {
  project: PortfolioProject
  index: number
  total: number
  progress: MotionValue<number>
  reducedMotion: boolean | null
  onLearnMore: (project: PortfolioProject) => void
  onEnlargePreview: (project: PortfolioProject) => void
}

function StackedProjectSlot({
  project,
  index,
  total,
  progress,
  reducedMotion,
  onLearnMore,
  onEnlargePreview,
}: StackedProjectSlotProps) {
  const isLast = index === total - 1
  const totalSteps = Math.max(total - 1, 1)
  const rangeStart = isLast ? 0 : index / totalSteps
  const depthFromTop = total - 1 - index
  const scaleStep = total <= 4 ? 0.045 : 0.022
  const targetScale = isLast ? 1 : Math.max(0.86, 1 - depthFromTop * scaleStep)
  const dimStep = total <= 4 ? 0.22 : 0.11
  const targetDim = isLast ? 0 : Math.min(0.54, depthFromTop * dimStep)

  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale])
  const dimOpacity = useTransform(progress, [rangeStart, 1], [0, targetDim])

  return (
    <li
      className="sticky top-[calc(var(--stack-base)+var(--stack-index)*var(--stack-step))] list-none"
      style={{ "--stack-index": index, zIndex: index + 1 } as CSSProperties}
    >
      <motion.div
        style={reducedMotion ? undefined : { scale, transformOrigin: "top center" }}
        className="relative will-change-transform"
      >
        <ProjectCard
          project={project}
          onLearnMore={onLearnMore}
          onEnlargePreview={onEnlargePreview}
          index={index}
          priority={index < 2}
        />
        {!reducedMotion && !isLast ? (
          <motion.div
            aria-hidden="true"
            style={{ opacity: dimOpacity }}
            className="pointer-events-none absolute inset-0 z-[15] rounded-3xl bg-[#020106]"
          />
        ) : null}
      </motion.div>
    </li>
  )
}

export function ProjectsShowcase({
  projects,
  listLabel = "Portfolio projects",
  stackOffset = "default",
}: ProjectsShowcaseProps) {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null)
  const [previewProject, setPreviewProject] = useState<PortfolioProject | null>(null)
  const reducedMotion = useReducedMotion()
  const stackRef = useRef<HTMLDivElement>(null)
  const isBelowHeader = stackOffset === "below-header"

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: isBelowHeader
      ? ["start 310px", "end 92%"]
      : ["start 200px", "end 780px"],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 36,
    mass: 0.25,
  })

  const isCompactStack = projects.length > 4

  return (
    <>
      <div ref={stackRef} className="relative">
        <ol
          className={cn(
            "relative flex list-none flex-col gap-10 pb-4 sm:gap-14 lg:gap-24",
            isBelowHeader
              ? "[--stack-base:86px] [--stack-step:12px] lg:[--stack-base:clamp(292px,34vh,336px)] lg:[--stack-step:14px]"
              : isCompactStack
                ? "[--stack-base:84px] [--stack-step:10px] lg:[--stack-base:clamp(140px,22vh,220px)] lg:[--stack-step:12px]"
                : "[--stack-base:86px] [--stack-step:12px] lg:[--stack-base:clamp(160px,26vh,250px)] lg:[--stack-step:18px]",
          )}
          aria-label={listLabel}
        >
          {projects.map((project, index) => (
            <StackedProjectSlot
              key={project.id}
              project={project}
              index={index}
              total={projects.length}
              progress={smoothProgress}
              reducedMotion={reducedMotion}
              onLearnMore={setSelectedProject}
              onEnlargePreview={setPreviewProject}
            />
          ))}
        </ol>
      </div>

      <ProjectPreviewLightbox
        project={previewProject}
        onClose={() => setPreviewProject(null)}
        onOpenDetails={setSelectedProject}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  )
}
