import { ArrowUpRight, ExternalLink, ZoomIn } from "lucide-react"
import Link from "next/link"
import { RiGithubFill } from "react-icons/ri"

import { IosGlassRim } from "@/components/site/ios-glass"
import { OptimizedPicture } from "@/components/site/optimized-picture"
import { ctaPrimaryClassName, ctaSecondaryClassName } from "@/components/site/site-styles"
import { projectImageUrl } from "@/lib/site"
import { cn } from "@/lib/utils"

export type ProjectTag = {
  label: string
  variant: "tech" | "feature"
}

export type PortfolioProject = {
  id: number
  slug: string
  name: string
  image: string
  /** Descriptive alt text for accessibility and image SEO. */
  imageAlt: string
  /** Short title for the image element and ImageObject schema name. */
  imageTitle: string
  link: string
  description: string
  tags: ProjectTag[]
  ctaLabel: string
  /** When true, primary CTA is shown disabled (e.g. internal client apps). */
  ctaDisabled?: boolean
  /** Tooltip when the primary CTA is disabled. */
  ctaDisabledReason?: string
  /** Client or company name when it may be shown publicly. */
  client?: string
  /** Shown on card, e.g. client project vs personal work. */
  roleLabel?: string
  /** True when built for a client (no formal contract / unnamed client). */
  isClientWork?: boolean
  /** Indexable project page on this site (e.g. /projects/tillqorin). */
  detailPath?: string
  /** Live product URL, distinct from marketing `link`. */
  appUrl?: string
  alternateName?: string | readonly string[]
  applicationCategory?: string
  operatingSystem?: string
  publisher?: { name: string; url: string }
  seoKeywords?: readonly string[]
  githubUrl?: string
  deploymentStatus?: string
  complianceNotice?: string
  hideCardLiveLink?: boolean
}

function splitDescription(description: string): [string, string] {
  const trimmed = description.trim()
  const match = /\.\s+(?=[A-Z])/.exec(trimmed)
  if (!match || match.index === undefined) {
    return [trimmed, ""]
  }
  const splitIndex = match.index + 1
  return [trimmed.slice(0, splitIndex).trim(), trimmed.slice(splitIndex).trim()]
}

const PROJECT_CARD_IMAGE_SIZES = "(max-width: 1024px) 100vw, 620px"

type ProjectCardProps = {
  project: PortfolioProject
  onLearnMore: (project: PortfolioProject) => void
  onEnlargePreview: (project: PortfolioProject) => void
  index: number
  /** LCP candidates, first project cards. */
  priority?: boolean
}

export function ProjectCard({
  project,
  onLearnMore,
  onEnlargePreview,
  index,
  priority,
}: ProjectCardProps) {
  const [leadCopy, bodyCopy] = splitDescription(project.description)
  const displayTags = project.tags.slice(0, 6)
  const imageAbsoluteUrl = projectImageUrl(project.image)
  const hasPublicLiveLink = !project.hideCardLiveLink && !project.ctaDisabled && Boolean(project.link)
  const categoryLabel = [project.roleLabel ?? "Featured Project", project.client]
    .filter(Boolean)
    .join(" · ")
  const badgeLabel = project.roleLabel ?? "Featured Project"
  const imageOnRight = index % 2 === 1

  return (
    <article
      id={project.slug}
      className={cn(
        "group relative isolate scroll-mt-28 overflow-hidden rounded-3xl border-0",
        "bg-[linear-gradient(160deg,rgba(14,18,36,0.96)_0%,rgba(7,10,22,0.96)_58%,rgba(5,7,18,0.98)_100%)]",
        "shadow-[0_24px_64px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.08)]",
      )}
      itemScope
      itemType="https://schema.org/SoftwareApplication"
    >
      <IosGlassRim variant="tile" className="z-[4] opacity-95" />

      <meta
        itemProp="applicationCategory"
        content={project.applicationCategory ?? "WebApplication"}
      />
      <meta
        itemProp="operatingSystem"
        content={project.operatingSystem ?? "Web Browser"}
      />

      <div
        className={cn(
          "relative z-[2] grid grid-cols-1 items-center gap-6 p-4 sm:gap-7 sm:p-6 lg:gap-9 lg:p-7",
          imageOnRight ? "lg:grid-cols-[1fr_1.12fr]" : "lg:grid-cols-[1.12fr_1fr]",
        )}
      >
        <button
          type="button"
          onClick={() => onEnlargePreview(project)}
          aria-label={`Enlarge preview of ${project.name}`}
          className={cn(
            "group/preview relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-2xl border-0 bg-[#050814] p-0 text-left shadow-[0_14px_38px_rgba(0,0,0,0.52)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/45",
            imageOnRight && "lg:order-2",
          )}
        >
          <meta itemProp="contentUrl" content={imageAbsoluteUrl} />
          <IosGlassRim
            variant="tile"
            className="z-[3] opacity-80 transition-opacity duration-300 group-hover/preview:opacity-100"
          />
          <OptimizedPicture
            src={project.image}
            alt={project.imageAlt}
            title={project.imageTitle}
            fill
            sizes={PROJECT_CARD_IMAGE_SIZES}
            priority={priority}
            className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover/preview:scale-[1.035]"
            itemProp="image"
          />
          <div
            className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#050814]/55 via-transparent to-[#050814]/15"
            aria-hidden="true"
          />
          <span
            aria-hidden="true"
            className="absolute top-3 right-3 z-[2] inline-flex items-center rounded-full bg-[rgba(4,7,18,0.74)] px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.12em] text-slate-200/95 uppercase backdrop-blur-md"
          >
            <IosGlassRim variant="pill" className="opacity-75" />
            <span className="relative z-[1]">{badgeLabel}</span>
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 z-[2] inline-flex translate-y-1 items-center gap-1.5 rounded-full bg-[rgba(4,7,18,0.82)] px-3 py-1.5 text-[0.72rem] font-medium text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover/preview:translate-y-0 group-hover/preview:opacity-100"
          >
            <IosGlassRim variant="pill" className="opacity-80" />
            <ZoomIn className="relative z-[1] size-3.5" aria-hidden="true" />
            <span className="relative z-[1]">Click to enlarge</span>
          </span>
        </button>

        <div
          className={cn(
            "flex min-w-0 flex-col justify-center",
            imageOnRight && "lg:order-1",
          )}
        >
          <div className="flex items-center">
            <span className="relative isolate inline-flex items-center rounded-full bg-sky-500/[0.11] px-3 py-1 text-[0.68rem] font-semibold tracking-[0.13em] text-sky-300 uppercase">
              <IosGlassRim variant="pill" className="opacity-75" />
              <span className="relative z-[1]">{categoryLabel}</span>
            </span>
          </div>

          <h3
            className="mt-3.5 text-2xl font-bold tracking-tight text-white sm:text-[1.75rem] lg:text-[1.95rem] lg:leading-[1.15]"
            itemProp="name"
          >
            {project.name}
          </h3>

          <p className="mt-3 line-clamp-3 text-[0.95rem] leading-[1.55] font-semibold text-slate-100 sm:text-[1.02rem]">
            {leadCopy}
          </p>

          {bodyCopy ? (
            <p className="mt-2.5 line-clamp-3 text-sm leading-[1.7] text-slate-400 sm:text-[0.93rem]">
              {bodyCopy}
            </p>
          ) : null}

          <p className="sr-only" itemProp="description">
            {project.description}
          </p>

          <ul
            className="mt-4 flex flex-wrap gap-2"
            aria-label={`${project.name} technologies and features`}
          >
            {displayTags.map((tag) => (
              <li key={tag.label}>
                <span
                  className={
                    tag.variant === "feature"
                      ? "inline-flex items-center rounded-lg border border-cyan-400/20 bg-cyan-500/[0.07] px-2.5 py-1 text-xs font-medium text-cyan-200/95"
                      : "inline-flex items-center rounded-lg border border-white/[0.09] bg-white/[0.045] px-2.5 py-1 text-xs font-medium text-slate-300"
                  }
                >
                  {tag.label}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {hasPublicLiveLink ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                title={`Open ${project.name}, opens in a new tab`}
                aria-label={`Open ${project.name} live site`}
                className={cn(ctaPrimaryClassName, "px-5 py-3 text-[0.88rem]")}
                itemProp="url"
              >
                {project.ctaLabel}
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            ) : project.detailPath ? (
              <Link
                href={project.detailPath}
                className={cn(ctaPrimaryClassName, "px-5 py-3 text-[0.88rem]")}
                aria-label={`Read full case study about ${project.name}`}
              >
                Case Study
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => onLearnMore(project)}
                className={cn(ctaPrimaryClassName, "cursor-pointer border-0 px-5 py-3 text-[0.88rem]")}
                aria-label={`Read full details about ${project.name}`}
              >
                Project Overview
              </button>
            )}

            {hasPublicLiveLink && project.detailPath ? (
              <Link
                href={project.detailPath}
                className={cn(ctaSecondaryClassName, "px-4 py-2.5 text-[0.85rem]")}
                aria-label={`Read full case study about ${project.name}`}
              >
                Case Study
              </Link>
            ) : null}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`View ${project.name} on GitHub, opens in a new tab`}
                aria-label={`Open ${project.name} GitHub repository`}
                className={cn(
                  ctaSecondaryClassName,
                  "inline-flex items-center gap-1.5 px-4 py-2.5 text-[0.85rem]",
                )}
              >
                <RiGithubFill className="size-4 shrink-0" aria-hidden="true" />
                <span>Repository</span>
              </a>
            ) : null}

            {project.ctaDisabled ? (
              <span
                title={
                  project.ctaDisabledReason ??
                  "Private client deployment under NDA, not publicly accessible."
                }
                className="relative isolate inline-flex items-center rounded-full border-0 glass-rim glass-rim-tag bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-400"
              >
                Private Client App (NDA)
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  )
}
