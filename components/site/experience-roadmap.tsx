import { Briefcase, ExternalLink, Map, Rocket, type LucideIcon } from "lucide-react"
import Link from "next/link"

import { ExperienceHomeRunway } from "@/components/site/experience-home-runway"
import { ExperienceRoadmapStack } from "@/components/site/experience-roadmap-stack"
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
  type GlassRim,
} from "@/components/site/site-styles"
import { pageFragmentId } from "@/lib/json-ld-ids"
import { cn } from "@/lib/utils"

export {
  type CareerMilestone,
  type ExperienceIcon,
  milestoneCardTone,
  milestoneLeftAccent,
}

const milestoneIcons: Record<ExperienceIcon, LucideIcon> = {
  rocket: Rocket,
  briefcase: Briefcase,
  compass: Map,
}

function MilestoneIcon({ icon, rim, className }: { icon: ExperienceIcon; rim: GlassRim; className?: string }) {
  const Icon = milestoneIcons[icon]
  return (
    <span className={cn(statIconClassName(rim), "size-11 shrink-0 rounded-xl sm:size-12", className)} aria-hidden="true">
      <Icon className="size-5" strokeWidth={2} />
    </span>
  )
}

function RoadmapNode({
  milestone,
  compact,
  variant = "full",
  stacked = false,
}: {
  milestone: CareerMilestone
  compact?: boolean
  variant?: "full" | "preview"
  stacked?: boolean
}) {
  const isPreview = variant === "preview"
  const headingId = `roadmap-${milestone.slug}-title`
  const accent = milestoneLeftAccent(milestone)

  return (
    <article
      id={`experience-${milestone.slug}`}
      aria-labelledby={headingId}
      itemScope
      itemType={
        milestone.kind === "vision"
          ? "https://schema.org/CreativeWork"
          : "https://schema.org/OrganizationRole"
      }
      className={cn("group/card relative isolate flex h-full flex-col", compact && "opacity-90")}
    >
      {milestone.kind !== "vision" ? (
        <>
          <meta itemProp="startDate" content={milestone.startDate} />
          {milestone.endDate ? <meta itemProp="endDate" content={milestone.endDate} /> : null}
        </>
      ) : null}

      <div
        className={cn(
          experienceCardClassName(milestoneCardTone(milestone)),
          "flex h-full flex-1 flex-col",
          compact ? "p-5 sm:p-6" : "p-6 sm:p-8",
          stacked &&
            "!bg-[linear-gradient(155deg,rgba(11,15,34,0.98)_0%,rgba(6,9,22,0.98)_100%)] backdrop-blur-none md:min-h-[470px]",
        )}
      >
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
        {!stacked ? (
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: "-1px",
              borderRadius: "inherit",
              padding: "2.5px 2.5px 2.5px 4.5px",
              background: `linear-gradient(90deg, ${accent.strong} 0px, ${accent.mid} 10px, transparent 22px)`,
              WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              maskComposite: "exclude",
              filter: "blur(5px)",
              opacity: 0.5,
              pointerEvents: "none",
              zIndex: 0,
            }}
          />
        ) : null}
        {stacked ? (
          <p className="mb-3 font-mono text-sm font-semibold text-violet-300/90 md:hidden">
            {milestone.roadmapYear}
          </p>
        ) : null}
        <div className="flex gap-3 sm:gap-4">
          <MilestoneIcon icon={milestone.icon} rim={milestone.rim} className="mt-0.5" />
          <div className="min-w-0 flex-1">
            <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-slate-400 uppercase">
              {milestone.phase}
            </p>
            <h3
              id={headingId}
              className={cn(
                "mt-1 font-semibold tracking-tight text-white",
                compact ? "text-lg" : "text-xl sm:text-2xl",
              )}
              itemProp={milestone.kind === "vision" ? "name" : "roleName"}
            >
              {milestone.roleTitle}
            </h3>
            {milestone.kind !== "vision" ? (
              <div className="mt-1">
                <p
                  className="text-sm text-slate-300"
                  itemProp="memberOf"
                  itemScope
                  itemType="https://schema.org/Organization"
                >
                  {milestone.organizationUrl ? (
                    <Link
                      href={milestone.organizationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex max-w-full items-center gap-1 break-words hover:text-white"
                      itemProp="url"
                    >
                      <span itemProp="name">{milestone.organization}</span>
                      <ExternalLink className="size-3.5 shrink-0 opacity-70" aria-hidden="true" />
                    </Link>
                  ) : (
                    <span itemProp="name">{milestone.organization}</span>
                  )}
                </p>
                {milestone.viaPlatform ? (
                  <p className="mt-1 text-xs text-amber-200/75">
                    Contract delivered via {milestone.viaPlatform}
                  </p>
                ) : null}
              </div>
            ) : (
              <p className="mt-1 text-sm text-violet-200/90">{milestone.organization}</p>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {milestone.isCurrent ? (
                <span
                  className={cn(
                    "relative isolate inline-flex shrink-0 items-center gap-1.5 rounded-full border-0 glass-rim glass-rim-tag bg-emerald-500/12 px-2.5 py-1 text-[0.65rem] font-semibold tracking-wide text-emerald-300 uppercase",
                    !stacked && "backdrop-blur-[12px]",
                  )}
                >
                  <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]" />
                  Current
                </span>
              ) : null}
              {milestone.kind === "client" ? (
                <span
                  className={cn(
                    "relative isolate inline-flex shrink-0 rounded-full border-0 glass-rim glass-rim-tag bg-amber-500/12 px-2.5 py-1 text-[0.65rem] font-semibold tracking-wide text-amber-200/90 uppercase",
                    !stacked && "backdrop-blur-[12px]",
                  )}
                >
                  Confidential
                </span>
              ) : null}
              <time
                className={cn(
                  "relative isolate inline-flex max-w-full items-center rounded-full border-0 glass-rim glass-rim-tag bg-[rgba(8,12,28,0.65)] px-2.5 py-1 text-[0.7rem] leading-snug text-slate-300",
                  !stacked && "backdrop-blur-[12px]",
                )}
                dateTime={milestone.startDate}
              >
                {milestone.periodLabel}
              </time>
            </div>
          </div>
        </div>

        {!compact ? (
          <>
            <p className="mt-5 text-sm leading-[1.8] text-slate-400 sm:text-[0.95rem]" itemProp="description">
              {isPreview ? milestone.summary : milestone.description}
            </p>

            {!isPreview && milestone.responsibilities && milestone.responsibilities.length > 0 ? (
              <div className="mt-6 border-t border-solid border-white/10 pt-5">
                <h4 className="mb-3 text-xs font-semibold tracking-[0.12em] text-slate-300 uppercase">
                  Responsibilities
                </h4>
                <ul className="space-y-2.5">
                  {milestone.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm leading-relaxed text-slate-400 before:mt-2 before:size-1.5 before:shrink-0 before:rounded-full before:bg-indigo-400/90 before:content-['']"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {!isPreview && milestone.outcomes && milestone.outcomes.length > 0 ? (
              <div className="mt-5">
                <h4 className="mb-3 text-xs font-semibold tracking-[0.12em] text-slate-300 uppercase">
                  Highlights
                </h4>
                <ul className="space-y-2.5">
                  {milestone.outcomes.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm leading-relaxed text-slate-400 before:mt-2 before:size-1.5 before:shrink-0 before:rounded-full before:bg-violet-400/80 before:content-['']"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label={`Skills at ${milestone.organization}`}>
              {milestone.skills.map((skill, skillIndex) => (
                <li key={skill}>
                  <span
                    className={cn(
                      experienceSkillPillClassName(skillIndex),
                      stacked && "backdrop-blur-none",
                    )}
                  >
                    <span>{skill}</span>
                  </span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="mt-3 text-sm leading-relaxed text-slate-400 line-clamp-2">{milestone.summary}</p>
        )}
      </div>
    </article>
  )
}

type ExperienceRoadmapProps = {
  milestones: CareerMilestone[]
  listLabel?: string
}

export function ExperienceRoadmap({
  milestones,
  listLabel = "Career roadmap, newest to oldest",
}: ExperienceRoadmapProps) {
  return (
    <ExperienceRoadmapStack
      listLabel={listLabel}
      items={milestones.map((m) => ({
        id: m.id,
        roadmapYear: m.roadmapYear,
        roleTitle: m.roleTitle,
        organization: m.organization,
        platformLabel: m.platformLabel,
        kind: m.kind,
        isCurrent: m.isCurrent,
      }))}
      cards={milestones.map((milestone) => (
        <RoadmapNode key={milestone.id} milestone={milestone} stacked />
      ))}
    />
  )
}

type ExperienceHomePreviewProps = {
  milestones: CareerMilestone[]
}

export function ExperienceHomePreview({ milestones }: ExperienceHomePreviewProps) {
  return <ExperienceHomeRunway milestones={[...milestones].reverse()} />
}

export function experienceListId(siteUrl: string, pagePath: string) {
  return pageFragmentId(siteUrl, pagePath === "/" ? "/" : "/experience", "career-roadmap")
}

export function buildExperienceItemListJsonLd(
  milestones: CareerMilestone[],
  siteUrl: string,
  pagePath: string,
) {
  const baseId = experienceListId(siteUrl, pagePath)

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": baseId,
    name: "Tayyab Full Stack Developer Career Roadmap",
    description:
      "Professional experience of Tayyab: freelance and contract full stack delivery for global clients, production web products including Tillqorin POS, AuditBloc, and Taylance CRM, and confidential Upwork contract work for Order AI LLC.",
    numberOfItems: milestones.filter((m) => m.kind !== "vision").length,
    itemListElement: milestones
      .filter((m) => m.kind !== "vision")
      .map((milestone, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "OrganizationRole",
          "@id": `${siteUrl}/experience#${milestone.id}`,
          roleName: milestone.roleTitle,
          description: milestone.description,
          startDate: milestone.startDate,
          ...(milestone.endDate ? { endDate: milestone.endDate } : {}),
          memberOf: {
            "@type": "Organization",
            name: milestone.organization,
            ...(milestone.organizationUrl ? { url: milestone.organizationUrl } : {}),
          },
        },
      })),
  }
}

export function buildExperienceWebPageJsonLd(
  siteUrl: string,
  pageTitle: string,
  pageDescription: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteUrl}/experience`,
    name: pageTitle,
    description: pageDescription,
    url: `${siteUrl}/experience`,
    isPartOf: { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: `${siteUrl}/`, name: "Tayyab | Full Stack Developer" },
    about: {
      "@type": "Person",
      "@id": `${siteUrl}/about`,
      name: "Tayyab",
      jobTitle: "Full Stack Web Developer",
      url: `${siteUrl}/about`,
    },
    mainEntity: { "@id": experienceListId(siteUrl, "/experience") },
  }
}
