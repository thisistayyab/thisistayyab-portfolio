"use client"

import { AnimatePresence, motion } from "framer-motion"
import {
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useRef,
  useState,
} from "react"

import { cn } from "@/lib/utils"

export const IOS_TAP_SPRING = {
  type: "spring" as const,
  stiffness: 500,
  damping: 28,
  mass: 0.72,
}

export const IOS_ACTIVE_PILL_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
  mass: 0.85,
}

export type IosGlassRimVariant = "capsule" | "pill" | "tile"

const rimBackgrounds: Record<IosGlassRimVariant, string> = {
  capsule:
    "radial-gradient(ellipse 32% 110% at 10% 0%, rgba(255, 255, 255, 0.30) 0%, rgba(255, 255, 255, 0.11) 48%, transparent 100%), radial-gradient(ellipse 28% 110% at 92% 100%, rgba(255, 255, 255, 0.20) 0%, rgba(255, 255, 255, 0.07) 50%, transparent 100%), linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.075) 52%, rgba(255, 255, 255, 0.11) 100%)",
  pill:
    "radial-gradient(ellipse 46% 105% at 22% 0%, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0.09) 52%, transparent 100%), radial-gradient(ellipse 40% 105% at 82% 100%, rgba(255, 255, 255, 0.18) 0%, transparent 100%), linear-gradient(180deg, rgba(255, 255, 255, 0.13) 0%, rgba(255, 255, 255, 0.07) 52%, rgba(255, 255, 255, 0.10) 100%)",
  tile:
    "radial-gradient(ellipse 40% 95% at 14% 0%, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0.08) 52%, transparent 100%), linear-gradient(180deg, rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0.06) 54%, rgba(255, 255, 255, 0.09) 100%)",
}

const rimMaskBaseStyle: CSSProperties = {
  padding: "1px",
  WebkitMask:
    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
  WebkitMaskComposite: "xor",
  mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
  maskComposite: "exclude",
}

export function IosGlassRim({
  variant = "capsule",
  className,
}: {
  variant?: IosGlassRimVariant
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit]",
        className,
      )}
      style={{
        ...rimMaskBaseStyle,
        background: rimBackgrounds[variant],
      }}
    />
  )
}

export type IosTapPulse = {
  id: number
  x: number
  y: number
}

export function useIosTapPulse() {
  const nextIdRef = useRef(0)
  const [pulse, setPulse] = useState<IosTapPulse | null>(null)

  const triggerPulse = useCallback((event: ReactPointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    nextIdRef.current += 1
    setPulse({
      id: nextIdRef.current,
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    })
  }, [])

  return { pulse, triggerPulse }
}

export function IosSpecularPulseLayer({
  pulse,
  reducedMotion,
}: {
  pulse: IosTapPulse | null
  reducedMotion: boolean | null
}) {
  if (reducedMotion) {
    return null
  }

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
    >
      <AnimatePresence>
        {pulse && (
          <motion.span
            key={pulse.id}
            initial={{ scale: 0.35, opacity: 0.24 }}
            animate={{ scale: 1.9, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute h-[110px] w-[110px] rounded-full"
            style={{
              left: pulse.x - 55,
              top: pulse.y - 55,
              background:
                "radial-gradient(circle, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.08) 45%, transparent 72%)",
            }}
          />
        )}
      </AnimatePresence>
    </span>
  )
}
