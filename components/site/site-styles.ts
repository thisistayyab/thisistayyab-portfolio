import { cn } from "@/lib/utils"

export type GlassRim = "default" | "nav" | "violet" | "purple" | "blue" | "pink"

/** Dark glass panel fill + shadow (navbar, stat cards, code card) */
export const navGlassClassName =
  "bg-[rgba(8,12,26,0.72)] shadow-[0_10px_36px_rgba(0,0,0,0.45),0_0_32px_rgba(59,130,246,0.12),0_0_48px_rgba(139,92,246,0.08)] backdrop-blur-[24px] backdrop-saturate-[170%]"

/** Experience / project cards — no backdrop-blur or hover lift (prevents hover jerk). */
export const contentCardClassName = cn(
  "bg-[rgba(8,12,26,0.78)] shadow-[0_8px_32px_rgba(0,0,0,0.18)]",
  "transition-[border-color,box-shadow] duration-300 ease-out",
  "hover:border-white/15",
  "hover:shadow-[0_16px_48px_rgba(0,0,0,0.28),0_0_32px_rgba(59,130,246,0.1)]",
)

/** Floating nav capsule — deep obsidian frosted glass matching neon rim reference */
export const navCapsuleClassName = cn(
  "relative isolate rounded-full border-0",
  "bg-[rgba(4,7,24,0.54)] shadow-[0_14px_40px_rgba(0,0,0,0.68),-10px_0_30px_rgba(124,42,232,0.26),12px_0_36px_rgba(14,142,236,0.3),0_0_22px_rgba(24,166,238,0.14),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-[20px] backdrop-saturate-[185%]",
  "glass-rim glass-rim-nav",
  "[&>*]:relative [&>*]:z-[1]",
)

export const glassBadgeClassName = cn(
  "relative isolate overflow-hidden rounded-full border-0",
  "py-[0.45rem] pl-3.5 pr-4",
  "bg-[rgba(6,4,22,0.74)] shadow-[0_8px_28px_rgba(0,0,0,0.48),-4px_0_16px_rgba(104,176,240,0.12),6px_0_22px_rgba(168,66,232,0.22)] backdrop-blur-[18px] backdrop-saturate-[175%]",
  "glass-rim glass-rim-badge",
  "[&>*]:relative [&>*]:z-[1]",
)

export const statusBadgeClassName = cn(
  "relative isolate rounded-full border-0 px-[1.15rem] py-[0.58rem]",
  "backdrop-blur-[18px] backdrop-saturate-[180%]",
  "glass-rim glass-rim-status",
  "[&>*]:relative [&>*]:z-[1]",
)

export const heroCodeCardClassName = cn(
  "relative isolate rounded-[1.15rem] border-0",
  "backdrop-blur-[18px] backdrop-saturate-[175%]",
  "glass-rim glass-rim-code",
  "[&>*]:relative [&>*]:z-[1]",
)

export const heroTagClassName = cn(
  "relative isolate inline-flex items-center gap-1.5 rounded-full border-0 whitespace-nowrap",
  "px-2.5 py-[0.38rem] text-[0.62rem] font-semibold uppercase tracking-[0.055em] text-white/95",
  "sm:px-[0.68rem] sm:py-[0.42rem] sm:text-[0.65rem]",
  "bg-[rgba(4,6,20,0.82)] shadow-[0_6px_18px_rgba(0,0,0,0.44)] backdrop-blur-[18px] backdrop-saturate-[175%]",
  "glass-rim glass-rim-tag",
  "[&>*]:relative [&>*]:z-[1]",
)

export type HeroTagRimTone =
  | "cyan-left"
  | "cyan-right"
  | "violet-quiet"
  | "violet-left"
  | "violet-diag"

export const heroTagRimToneClassNames: Record<HeroTagRimTone, string> = {
  "cyan-left": "glass-rim-tag-cyan-left",
  "cyan-right": "glass-rim-tag-cyan-right",
  "violet-quiet": "",
  "violet-left": "glass-rim-tag-violet-left",
  "violet-diag": "glass-rim-tag-violet-diag",
}

export const heroTagToneOrder: readonly HeroTagRimTone[] = [
  "cyan-left",
  "cyan-right",
  "violet-quiet",
  "violet-left",
  "violet-diag",
]

/** Unified neon active surface matching the navbar active item */
export const activePillSurfaceClassName = cn(
  "cta-primary-glass relative isolate overflow-hidden border-transparent text-white",
  "bg-[linear-gradient(92deg,#9B22FA_0%,#5346FF_50%,#1296FF_84%,#1BA8FF_100%)]",
  "shadow-[0_0_18px_rgba(146,38,252,0.38),5px_0_20px_rgba(18,150,255,0.34),inset_0_1px_3px_rgba(255,255,255,0.14),inset_0_-2px_6px_rgba(10,14,68,0.28)]",
)

export const ctaPrimaryClassName = cn(
  activePillSurfaceClassName,
  "inline-flex items-center justify-center gap-2 rounded-full border-0 px-[1.35rem] py-[0.78rem] text-[0.88rem] leading-none font-semibold no-underline [text-shadow:0_1px_2px_rgba(16,8,54,0.3)]",
  "transition-[transform,box-shadow,filter] duration-300 ease-out hover:-translate-y-0.5 hover:brightness-[1.05]",
  "hover:shadow-[0_0_22px_rgba(146,38,252,0.46),6px_0_24px_rgba(18,150,255,0.42),inset_0_1px_4px_rgba(255,255,255,0.18),inset_0_-2px_6px_rgba(10,14,68,0.28)]",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020106]",
)

export const ctaSecondaryClassName = cn(
  "cta-secondary-glass relative isolate overflow-hidden inline-flex items-center justify-center gap-2 rounded-full border-0 px-[1.35rem] py-[0.78rem] text-[0.88rem] leading-none font-semibold text-white/95 no-underline",
  "bg-[rgba(6,7,24,0.3)] backdrop-blur-[18px] backdrop-saturate-[170%]",
  "shadow-[0_8px_28px_rgba(0,0,0,0.42),0_0_20px_rgba(139,92,246,0.18),inset_0_1px_0.5px_rgba(232,216,255,0.22)]",
  "transition-[transform,box-shadow,background-color,color] duration-300 ease-out hover:-translate-y-0.5 hover:bg-[rgba(18,12,44,0.44)] hover:text-white",
  "hover:shadow-[0_12px_34px_rgba(0,0,0,0.5),0_0_30px_rgba(164,104,252,0.34),inset_0_1px_0.5px_rgba(244,232,255,0.34)]",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020106]",
)

export const navCtaClassName = cn(
  "nav-cta-glow relative isolate overflow-hidden inline-flex items-center gap-3 rounded-full border-0 px-6 py-[0.7rem] text-[0.84rem] leading-none font-semibold text-white no-underline",
  "bg-[rgba(4,7,26,0.58)]",
  "shadow-[0_0_18px_rgba(104,76,204,0.18),0_0_16px_rgba(32,148,236,0.14)]",
  "backdrop-blur-[14px] backdrop-saturate-[150%] glass-rim glass-rim-nav-cta",
  "transition-[box-shadow] duration-300 ease-out",
  "hover:shadow-[0_0_26px_rgba(139,92,246,0.34),0_0_24px_rgba(38,188,246,0.26)]",
  "[&>*]:relative [&>*]:z-[1]",
)

export const statsBarClassName = cn(
  "relative isolate w-full rounded-[1.15rem] border-0",
  "backdrop-blur-[24px] backdrop-saturate-[180%]",
  "glass-rim glass-rim-stats",
  "[&>*]:relative [&>*]:z-[1]",
)

export const statCardClassName = cn(
  navGlassClassName,
  "flex min-h-[5.5rem] w-full flex-row items-center gap-3.5 rounded-[0.875rem] p-[0.95rem_1rem] transition-transform duration-300 ease-out sm:gap-[0.95rem] sm:p-4",
  "hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(0,0,0,0.4),0_0_28px_rgba(59,130,246,0.16),0_0_44px_rgba(139,92,246,0.12)]",
  "[&>*]:relative [&>*]:z-[1]",
)

export const navMobileBrandClassName = cn(
  "font-brand min-w-0 flex-1 truncate no-underline text-slate-50 transition-colors duration-300",
  "text-[clamp(0.82rem,3.8vw,1rem)] font-semibold leading-tight tracking-[-0.01em] py-0.5 pl-2 pr-3",
  "hover:text-violet-300",
)

export const navMobileSheetPanelClassName = cn(
  "relative isolate h-full overflow-y-auto",
  "bg-[linear-gradient(165deg,rgba(8,12,24,0.97)_0%,rgba(59,130,246,0.06)_35%,rgba(88,28,135,0.08)_65%,rgba(2,6,14,0.99)_100%)]",
  "border-l border-blue-500/20",
  "shadow-[-12px_0_48px_rgba(0,0,0,0.6),-4px_0_32px_rgba(59,130,246,0.08),inset_1px_0_0_rgba(59,130,246,0.18)]",
  "backdrop-blur-[26px] backdrop-saturate-[135%]",
  "before:pointer-events-none before:absolute before:top-0 before:bottom-0 before:left-0 before:w-px",
  "before:bg-gradient-to-b before:from-blue-500/45 before:via-blue-500/25 before:to-violet-500/35",
)

export const navMobileLinkClassName = cn(
  "relative isolate overflow-hidden block rounded-[0.875rem] border px-4 py-3.5 text-[0.95rem] font-medium text-white/90 no-underline transition-colors duration-300",
  "border-blue-500/20 bg-[rgba(8,12,24,0.8)]",
  "shadow-[inset_0_1px_0_rgba(59,130,246,0.1),inset_0_-1px_0_rgba(139,92,246,0.08)]",
  "hover:border-blue-500/35 hover:bg-slate-900/90 hover:text-white",
  "hover:shadow-[inset_0_0_16px_rgba(59,130,246,0.08),inset_0_1px_0_rgba(59,130,246,0.12)]",
)

export const navMobileLinkActiveClassName = cn(
  activePillSurfaceClassName,
  "font-semibold hover:text-white",
)

const statIconToneClasses: Partial<Record<GlassRim, string>> = {
  violet:
    "glass-rim-stat-icon-violet [&_svg]:text-violet-200 [&_svg]:drop-shadow-[0_0_8px_rgba(192,132,252,0.92)]",
  purple:
    "glass-rim-stat-icon-purple [&_svg]:text-purple-200 [&_svg]:drop-shadow-[0_0_8px_rgba(208,132,252,0.92)]",
  blue: "glass-rim-stat-icon-blue [&_svg]:text-[#56E0FF] [&_svg]:drop-shadow-[0_0_8px_rgba(56,214,255,0.95)]",
  pink: "glass-rim-stat-icon-pink [&_svg]:text-purple-200 [&_svg]:drop-shadow-[0_0_8px_rgba(216,148,255,0.94)]",
}

export const heroActionsClassName =
  "flex w-full flex-wrap items-center justify-center gap-[0.85rem] lg:justify-start"

export function statIconClassName(tone: GlassRim) {
  return cn(
    "relative isolate inline-flex size-11 shrink-0 items-center justify-center rounded-[0.8rem] border-0 backdrop-blur-[14px] sm:size-12",
    "glass-rim glass-rim-stat-icon",
    "[&>*]:relative [&>*]:z-[1]",
    statIconToneClasses[tone],
  )
}

export type ContactCardTone = "blue" | "sky" | "violet" | "purple"

const contactCardToneClasses: Record<ContactCardTone, string> = {
  blue: "glass-rim-contact-blue",
  sky: "glass-rim-contact-sky",
  violet: "glass-rim-contact-violet",
  purple: "glass-rim-contact-purple",
}

/** Return unified glass rim + inner glow classes for contact channel/info cards. */
export function contactCardClassName(tone: ContactCardTone) {
  return cn(
    "relative isolate rounded-xl border-0 backdrop-blur-[18px] backdrop-saturate-[170%]",
    "transition-[box-shadow] duration-300 ease-out",
    "glass-rim glass-rim-contact",
    "[&>*]:relative [&>*]:z-[1]",
    contactCardToneClasses[tone],
  )
}

const techPanelRimClasses: Record<"violet" | "blue" | "purple" | "pink", string> = {
  violet: "",
  blue: "glass-rim-tech-panel-blue",
  purple: "glass-rim-tech-panel-purple",
  pink: "glass-rim-tech-panel-pink",
}

/** Return unified frosted glass rim classes for the outer Tech Stack category panel. */
export function techPanelClassName(rim: "violet" | "blue" | "purple" | "pink") {
  return cn(
    "relative isolate rounded-2xl border-0 backdrop-blur-[24px] backdrop-saturate-[180%]",
    "glass-rim glass-rim-tech-panel",
    "[&>*]:relative [&>*]:z-[1]",
    techPanelRimClasses[rim],
  )
}

const skillCardToneOrder = ["cyan-left", "violet-left", "sky-right", "purple-diag"] as const

const skillCardToneClasses: Record<(typeof skillCardToneOrder)[number], string> = {
  "cyan-left": "",
  "violet-left": "glass-rim-skill-violet-left",
  "sky-right": "glass-rim-skill-sky-right",
  "purple-diag": "glass-rim-skill-purple-diag",
}

/** Return subtly varied 1.25px frosted glass card classes for each skill row. */
export function skillCardClassName(index: number) {
  const tone = skillCardToneOrder[index % skillCardToneOrder.length]
  return cn(
    "relative isolate rounded-xl border-0 backdrop-blur-[14px]",
    "glass-rim glass-rim-skill",
    "[&>*]:relative [&>*]:z-[1]",
    skillCardToneClasses[tone],
  )
}

/** Return standalone floating glass tab pill styling without an outer track bar. */
export function techTabInactiveClassName(index: number) {
  const rimTone = heroTagToneOrder[index % heroTagToneOrder.length]
  return cn(
    "bg-[rgba(5,8,24,0.72)] text-slate-300 shadow-[0_6px_18px_rgba(0,0,0,0.36)] backdrop-blur-[16px] backdrop-saturate-[170%]",
    "transition-colors duration-200 hover:bg-[rgba(14,16,44,0.82)] hover:text-white",
    "glass-rim glass-rim-tag",
    "[&>*]:relative [&>*]:z-[1]",
    heroTagRimToneClassNames[rimTone],
  )
}

export type ExperienceCardTone = "violet" | "blue" | "purple" | "client" | "vision"

const experienceCardToneClasses: Record<ExperienceCardTone, string> = {
  violet: "",
  blue: "glass-rim-experience-blue",
  purple: "glass-rim-experience-purple",
  client: "glass-rim-experience-client",
  vision: "glass-rim-experience-vision",
}

/** Return unified 1.5px frosted glass card classes for experience & roadmap cards. */
export function experienceCardClassName(tone: ExperienceCardTone) {
  return cn(
    "relative isolate rounded-2xl border-0 backdrop-blur-[20px] backdrop-saturate-[175%]",
    "glass-rim glass-rim-experience",
    "[&>*]:relative [&>*]:z-[1]",
    experienceCardToneClasses[tone],
  )
}

/** Return subtle varied frosted glass skill pill styling inside experience cards. */
export function experienceSkillPillClassName(index: number) {
  const rimTone = heroTagToneOrder[index % heroTagToneOrder.length]
  return cn(
    "relative isolate inline-flex items-center rounded-full border-0 px-2.5 py-1",
    "text-[0.65rem] font-semibold tracking-[0.055em] text-slate-200 uppercase",
    "bg-[rgba(5,8,24,0.72)] shadow-[0_4px_14px_rgba(0,0,0,0.32)] backdrop-blur-[14px]",
    "glass-rim glass-rim-tag",
    "[&>*]:relative [&>*]:z-[1]",
    heroTagRimToneClassNames[rimTone],
  )
}
