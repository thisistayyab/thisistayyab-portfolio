import { Clock, Globe, Mail, MapPin } from "lucide-react"
import Link from "next/link"
import { RiGithubFill, RiLinkedinFill } from "react-icons/ri"

import { GlassSurface } from "@/components/site/glass-surface"
import {
  contactCardClassName,
  contentCardClassName,
  statIconClassName,
} from "@/components/site/site-styles"
import { profileEmail, profileSameAs } from "@/lib/site"
import { cn } from "@/lib/utils"

const socialLinks = [
  {
    label: "GitHub",
    href: profileSameAs[0],
    Icon: RiGithubFill,
    color: "#e2e8f0",
  },
  {
    label: "LinkedIn",
    href: profileSameAs[1],
    Icon: RiLinkedinFill,
    color: "#38bdf8",
  },
] as const

type ContactInfoPanelProps = {
  compact?: boolean
}

export function ContactInfoPanel({ compact = false }: ContactInfoPanelProps) {
  return (
    <aside className="flex flex-col gap-4" aria-label="Contact information">
      <GlassSurface
        rim="blue"
        className={cn(
          contentCardClassName,
          "rounded-2xl border border-white/10 p-5 sm:p-6",
        )}
      >
        <h3 className="text-sm font-semibold text-white">Direct contact</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          {compact
            ? "Share your project scope, timeline, and budget range if you have one."
            : "Available for full stack product work, SaaS builds, API development, and AI automation engagements."}
        </p>

        <a
          href={`mailto:${profileEmail}?subject=Project%20Inquiry`}
          className={cn(
            contactCardClassName("blue"),
            "group mt-5 flex items-center gap-3 p-4 no-underline",
          )}
        >
          <span
            className={cn(
              statIconClassName("blue"),
              "size-10 rounded-[0.72rem] sm:size-10",
            )}
            aria-hidden="true"
          >
            <Mail className="relative z-[1] size-[1.15rem]" strokeWidth={1.9} />
          </span>
          <span className="min-w-0">
            <span className="block text-xs text-slate-500">Email</span>
            <span className="block truncate text-sm font-medium text-white group-hover:text-cyan-200">
              {profileEmail}
            </span>
          </span>
        </a>

        <div className="mt-4 flex flex-wrap gap-2">
          {socialLinks.map(({ label, href, Icon, color }) => (
            <Link
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                contentCardClassName,
                "inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-300 no-underline transition-colors hover:text-white",
              )}
            >
              <Icon size={16} style={{ color }} aria-hidden="true" />
              {label}
            </Link>
          ))}
        </div>
      </GlassSurface>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
        <div className={cn(contactCardClassName("violet"), "flex items-start gap-3 p-4")}>
          <span
            className={cn(
              statIconClassName("violet"),
              "size-10 rounded-[0.72rem] sm:size-10",
            )}
            aria-hidden="true"
          >
            <Clock className="relative z-[1] size-[1.15rem]" strokeWidth={1.9} />
          </span>
          <div>
            <p className="text-sm font-medium text-white">Response time</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Usually replies within a few hours (same business day).
            </p>
          </div>
        </div>
        <div className={cn(contactCardClassName("sky"), "flex items-start gap-3 p-4")}>
          <span
            className={cn(
              statIconClassName("blue"),
              "size-10 rounded-[0.72rem] sm:size-10",
            )}
            aria-hidden="true"
          >
            <MapPin className="relative z-[1] size-[1.15rem]" strokeWidth={1.9} />
          </span>
          <div>
            <p className="text-sm font-medium text-white">Location</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Pakistan · Remote worldwide
            </p>
          </div>
        </div>
      </div>

      {!compact && (
        <div className={cn(contactCardClassName("purple"), "flex items-start gap-3 p-4")}>
          <span
            className={cn(
              statIconClassName("purple"),
              "size-10 rounded-[0.72rem] sm:size-10",
            )}
            aria-hidden="true"
          >
            <Globe className="relative z-[1] size-[1.15rem]" strokeWidth={1.9} />
          </span>
          <div>
            <p className="text-sm font-medium text-white">Working with clients</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Startup teams, SaaS product owners, agencies, and businesses that need a dependable full stack
              engineer from discovery through launch.
            </p>
          </div>
        </div>
      )}
    </aside>
  )
}
