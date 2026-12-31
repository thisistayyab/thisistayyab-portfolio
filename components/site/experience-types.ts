import type { GlassRim } from "@/components/site/site-styles"

export type ExperienceIcon = "rocket" | "briefcase" | "compass"

export type CareerMilestone = {
  id: string
  slug: string
  kind: "freelance" | "client" | "vision"
  /** When client work was sourced through a platform (e.g. Upwork). */
  viaPlatform?: string
  phase: string
  roadmapYear: string
  roleTitle: string
  organization: string
  organizationUrl?: string
  periodLabel: string
  startDate: string
  endDate?: string
  isCurrent: boolean
  platformLabel: string
  summary: string
  description: string
  responsibilities?: readonly string[]
  outcomes?: readonly string[]
  skills: readonly string[]
  rim: GlassRim
  icon: ExperienceIcon
}

export type ExperienceCardTone = "violet" | "blue" | "purple" | "client" | "vision"

/** Map a career milestone to its matching frosted experience glass card rim tone. */
export function milestoneCardTone(milestone: CareerMilestone): ExperienceCardTone {
  if (milestone.kind === "vision") return "vision"
  if (milestone.kind === "client") return "client"
  if (milestone.rim === "blue") return "blue"
  if (milestone.rim === "purple") return "purple"
  return "violet"
}

/** Return signature left-edge accent gradient colors for each milestone card. */
export function milestoneLeftAccent(milestone: CareerMilestone): {
  strong: string
  mid: string
  glow: string
} {
  if (milestone.kind === "vision") {
    return {
      strong: "rgba(167, 139, 250, 0.58)",
      mid: "rgba(139, 92, 246, 0.34)",
      glow: "rgba(139, 92, 246, 0.14)",
    }
  }
  if (milestone.kind === "client") {
    return {
      strong: "rgba(245, 158, 11, 0.96)",
      mid: "rgba(251, 191, 36, 0.64)",
      glow: "rgba(245, 158, 11, 0.28)",
    }
  }
  if (milestone.id === "upwork") {
    return {
      strong: "rgba(16, 185, 129, 0.96)",
      mid: "rgba(52, 211, 153, 0.66)",
      glow: "rgba(16, 185, 129, 0.28)",
    }
  }
  if (milestone.rim === "purple") {
    return {
      strong: "rgba(29, 191, 115, 0.95)",
      mid: "rgba(74, 222, 128, 0.62)",
      glow: "rgba(29, 191, 115, 0.26)",
    }
  }
  return {
    strong: "rgba(168, 85, 247, 0.98)",
    mid: "rgba(192, 132, 252, 0.68)",
    glow: "rgba(168, 85, 247, 0.34)",
  }
}
