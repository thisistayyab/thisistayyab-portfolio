import {
  Fingerprint,
  Globe,
  Rocket,
  ScanSearch,
  ShieldCheck,
  Smartphone,
  Webhook,
} from "lucide-react"
import Image from "next/image"
import type { ReactNode } from "react"
import {
  SiExpo,
  SiFfmpeg,
  SiFramer,
  SiGit,
  SiGithubactions,
  SiLeetcode,
  SiLinux,
  SiMui,
  SiOpenai,
  SiPrisma,
  SiRedis,
  SiShadcnui,
  SiSqlite,
  SiTypescript,
  SiVercel,
  SiVite,
  SiWebrtc,
} from "react-icons/si"

import type { TechStackIconKey, TechStackItem } from "@/lib/data/tech-stack"
import { cn } from "@/lib/utils"

export function techIconSrc(filename: string) {
  return `/images/tech-icons/${encodeURIComponent(filename)}`
}

export const darkTechIconFiles = new Set([
  "nextjs.svg",
  "socket.io.svg",
  "authentication.svg",
])

export const vectorTechIcons: Record<TechStackIconKey, ReactNode> = {
  typescript: <SiTypescript className="size-full text-[#3178C6]" aria-hidden="true" />,
  shadcn: <SiShadcnui className="size-full text-slate-100" aria-hidden="true" />,
  framer: <SiFramer className="size-full text-[#0055FF]" aria-hidden="true" />,
  mui: <SiMui className="size-full text-[#007FFF]" aria-hidden="true" />,
  vite: <SiVite className="size-full text-[#646CFF]" aria-hidden="true" />,
  expo: <SiExpo className="size-full text-white" aria-hidden="true" />,
  mobile: <Smartphone className="size-full text-sky-400" aria-hidden="true" />,
  sqlite: <SiSqlite className="size-full text-[#38BDF8]" aria-hidden="true" />,
  biometric: <Fingerprint className="size-full text-emerald-400" aria-hidden="true" />,
  store: <Rocket className="size-full text-violet-300" aria-hidden="true" />,
  rest: <Globe className="size-full text-cyan-400" aria-hidden="true" />,
  webrtc: <SiWebrtc className="size-full text-sky-400" aria-hidden="true" />,
  webhooks: <Webhook className="size-full text-indigo-400" aria-hidden="true" />,
  playwright: <ScanSearch className="size-full text-emerald-400" aria-hidden="true" />,
  ffmpeg: <SiFfmpeg className="size-full text-[#007808]" aria-hidden="true" />,
  redis: <SiRedis className="size-full text-[#DC382D]" aria-hidden="true" />,
  prisma: <SiPrisma className="size-full text-teal-300" aria-hidden="true" />,
  git: <SiGit className="size-full text-[#F05032]" aria-hidden="true" />,
  cicd: <SiGithubactions className="size-full text-[#2088FF]" aria-hidden="true" />,
  vercel: <SiVercel className="size-full text-white" aria-hidden="true" />,
  linux: <SiLinux className="size-full text-[#FCC624]" aria-hidden="true" />,
  leetcode: <SiLeetcode className="size-full text-[#FFA116]" aria-hidden="true" />,
  openai: <SiOpenai className="size-full text-[#10A37F]" aria-hidden="true" />,
  wcag: <ShieldCheck className="size-full text-rose-400" aria-hidden="true" />,
}

export function TechIcon({
  item,
  size = 18,
  className,
}: {
  item: Pick<TechStackItem, "name" | "icon" | "iconKey">
  size?: number
  className?: string
}) {
  const isDarkIcon = Boolean(item.icon && darkTechIconFiles.has(item.icon))

  if (item.icon) {
    return (
      <Image
        src={techIconSrc(item.icon)}
        alt=""
        width={size}
        height={size}
        draggable={false}
        style={{ width: size, height: size }}
        className={cn(
          "pointer-events-none shrink-0 object-contain select-none [-webkit-user-drag:none]",
          isDarkIcon && "opacity-95 brightness-0 invert",
          className,
        )}
        aria-hidden="true"
      />
    )
  }

  if (item.iconKey) {
    return (
      <span
        style={{ width: size, height: size }}
        className={cn("pointer-events-none inline-flex shrink-0 items-center justify-center select-none", className)}
        aria-hidden="true"
      >
        {vectorTechIcons[item.iconKey]}
      </span>
    )
  }

  return (
    <span
      style={{ width: size, height: size }}
      className={cn(
        "pointer-events-none inline-flex shrink-0 items-center justify-center rounded-md bg-white/5 text-[0.55rem] font-bold text-violet-300 select-none",
        className,
      )}
      aria-hidden="true"
    >
      {item.name.charAt(0)}
    </span>
  )
}
