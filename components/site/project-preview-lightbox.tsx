"use client"

import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight, ExternalLink, X } from "lucide-react"
import Link from "next/link"
import { useEffect } from "react"

import { IosGlassRim } from "@/components/site/ios-glass"
import { OptimizedPicture } from "@/components/site/optimized-picture"
import type { PortfolioProject } from "@/components/site/project-card"
import { ctaPrimaryClassName, ctaSecondaryClassName } from "@/components/site/site-styles"
import { cn } from "@/lib/utils"

type ProjectPreviewLightboxProps = {
  project: PortfolioProject | null
  onClose: () => void
  onOpenDetails?: (project: PortfolioProject) => void
}

export function ProjectPreviewLightbox({
  project,
  onClose,
  onOpenDetails,
}: ProjectPreviewLightboxProps) {
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!project) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }

    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [project, onClose])

  const hasPublicLiveLink = Boolean(
    project && !project.hideCardLiveLink && !project.ctaDisabled && project.link,
  )

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-preview-backdrop"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[3100] flex items-center justify-center bg-[rgba(2,4,12,0.88)] p-4 backdrop-blur-md sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-lightbox-title"
        >
          <motion.div
            key={project.slug}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "relative isolate w-full max-w-5xl overflow-hidden rounded-3xl border-0",
              "bg-[rgba(8,12,26,0.96)] shadow-[0_32px_96px_rgba(0,0,0,0.78)]",
            )}
            onClick={(event) => event.stopPropagation()}
          >
            <IosGlassRim variant="tile" className="z-[3] opacity-95" />

            <div className="relative z-[2] flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-6">
              <div className="flex min-w-0 flex-wrap items-center gap-3">
                <span className="relative isolate inline-flex items-center rounded-full bg-sky-500/[0.11] px-2.5 py-1 text-[0.66rem] font-semibold tracking-[0.12em] text-sky-300 uppercase">
                  <IosGlassRim variant="pill" className="opacity-75" />
                  <span className="relative z-[1]">
                    {project.roleLabel ?? "Featured Project"}
                  </span>
                </span>
                <h2
                  id="project-lightbox-title"
                  className="truncate text-lg font-bold tracking-tight text-white sm:text-xl"
                >
                  {project.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close enlarged preview"
                className="relative isolate inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-white/[0.05] text-slate-200 transition-colors hover:bg-white/[0.12] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/45"
              >
                <IosGlassRim variant="pill" className="opacity-80" />
                <X className="relative z-[1] size-4.5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative z-[2] aspect-[16/10] w-full overflow-hidden bg-[#040612]">
              <OptimizedPicture
                src={project.image}
                alt={project.imageAlt}
                title={project.imageTitle}
                fill
                sizes="(max-width: 1280px) 95vw, 1024px"
                priority
                className="object-contain"
              />
            </div>

            <div className="relative z-[2] flex flex-col gap-3 border-t border-white/[0.08] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="text-sm text-slate-400">{project.imageTitle}</p>

              <div className="flex flex-wrap items-center gap-2.5">
                {hasPublicLiveLink ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(ctaPrimaryClassName, "px-4 py-2.5 text-[0.84rem]")}
                  >
                    {project.ctaLabel}
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                ) : null}

                {project.detailPath ? (
                  <Link
                    href={project.detailPath}
                    onClick={onClose}
                    className={cn(
                      hasPublicLiveLink ? ctaSecondaryClassName : ctaPrimaryClassName,
                      "px-4 py-2.5 text-[0.84rem]",
                    )}
                  >
                    Case Study
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                ) : !hasPublicLiveLink && onOpenDetails ? (
                  <button
                    type="button"
                    onClick={() => {
                      const target = project
                      onClose()
                      onOpenDetails(target)
                    }}
                    className={cn(
                      ctaPrimaryClassName,
                      "cursor-pointer border-0 px-4 py-2.5 text-[0.84rem]",
                    )}
                  >
                    Project Overview
                  </button>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
