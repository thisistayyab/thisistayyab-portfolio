"use client"

import { motion, useAnimate, useReducedMotion } from "framer-motion"
import {
  type FocusEvent,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useRef,
} from "react"

import {
  IOS_TAP_SPRING,
  IosGlassRim,
  IosSpecularPulseLayer,
  useIosTapPulse,
} from "@/components/site/ios-glass"
import { ctaPrimaryClassName } from "@/components/site/site-styles"
import { cn } from "@/lib/utils"

type DownloadCvButtonProps = {
  href?: string
  label?: string
  variant?: "subtle" | "primary"
  className?: string
}

const EASE_OUT_APPLE = [0.22, 1, 0.36, 1] as const
const EASE_IN_DROP = [0.4, 0, 1, 1] as const

export function DownloadCvButton({
  href = "/Tayyab-CV.pdf",
  label = "Download CV",
  variant = "subtle",
  className,
}: DownloadCvButtonProps) {
  const reducedMotion = useReducedMotion()
  const [scope, animate] = useAnimate<HTMLAnchorElement>()
  const { pulse, triggerPulse } = useIosTapPulse()

  const mountedRef = useRef(true)
  const hoveredRef = useRef(false)
  const animatingRef = useRef(false)
  const loopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearLoopTimer = useCallback(() => {
    if (loopTimerRef.current !== null) {
      clearTimeout(loopTimerRef.current)
      loopTimerRef.current = null
    }
  }, [])

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      clearLoopTimer()
    }
  }, [clearLoopTimer])

  const playSheen = useCallback(() => {
    if (reducedMotion || !mountedRef.current || !scope.current) {
      return
    }
    void animate(
      "[data-sheen]",
      { x: ["-140%", "320%"], opacity: [0, 1, 0] },
      { duration: 0.78, ease: EASE_OUT_APPLE },
    )
  }, [animate, reducedMotion, scope])

  const runDownloadDrop = useCallback(async () => {
    if (
      reducedMotion ||
      animatingRef.current ||
      !mountedRef.current ||
      !scope.current
    ) {
      return
    }

    animatingRef.current = true
    try {
      void animate(
        "[data-tray]",
        { y: [0, 1.4, 0] },
        { duration: 0.3, delay: 0.14, ease: EASE_OUT_APPLE },
      )
      void animate(
        "[data-tray-glow]",
        { scaleX: [0.2, 1, 0.3], opacity: [0, 0.85, 0] },
        { duration: 0.34, delay: 0.13, ease: "easeOut" },
      )
      await animate(
        "[data-arrow]",
        { y: 13, opacity: 0 },
        { duration: 0.24, ease: EASE_IN_DROP },
      )

      if (!mountedRef.current || !scope.current) {
        return
      }

      await animate("[data-arrow]", { y: -13, opacity: 0 }, { duration: 0 })

      if (!mountedRef.current || !scope.current) {
        return
      }

      void animate(
        "[data-tray]",
        { y: [0, 1.0, 0] },
        { duration: 0.26, delay: 0.22, ease: EASE_OUT_APPLE },
      )
      await animate(
        "[data-arrow]",
        { y: [-13, 1.6, 0], opacity: [0, 1, 1] },
        { duration: 0.44, times: [0, 0.72, 1], ease: EASE_OUT_APPLE },
      )
    } finally {
      animatingRef.current = false
      if (mountedRef.current && hoveredRef.current && !reducedMotion) {
        clearLoopTimer()
        loopTimerRef.current = setTimeout(() => {
          void runDownloadDrop()
        }, 950)
      }
    }
  }, [animate, clearLoopTimer, reducedMotion, scope])

  const handlePointerEnter = useCallback(() => {
    hoveredRef.current = true
    clearLoopTimer()
    playSheen()
    void runDownloadDrop()
  }, [clearLoopTimer, playSheen, runDownloadDrop])

  const handlePointerLeave = useCallback(() => {
    hoveredRef.current = false
    clearLoopTimer()
  }, [clearLoopTimer])

  const handlePointerDown = useCallback(
    (event: ReactPointerEvent<HTMLAnchorElement>) => {
      triggerPulse(event)
    },
    [triggerPulse],
  )

  const handleFocus = useCallback(
    (event: FocusEvent<HTMLAnchorElement>) => {
      if (event.currentTarget.matches(":focus-visible")) {
        playSheen()
        void runDownloadDrop()
      }
    },
    [playSheen, runDownloadDrop],
  )

  const handleClick = useCallback(() => {
    void runDownloadDrop()
  }, [runDownloadDrop])

  const downloadIcon = (
    <span
      aria-hidden="true"
      className="relative inline-flex size-4 shrink-0 items-center justify-center"
    >
      <span className="pointer-events-none absolute inset-x-0 top-0 h-[12px] overflow-hidden">
        <svg
          data-arrow
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.15"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4 overflow-visible will-change-transform"
        >
          <path d="M12 3.5v11.25" />
          <path d="M7.5 10.5 12 15l4.5-4.5" />
        </svg>
      </span>
      <svg
        data-tray
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.15"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none relative size-4 will-change-transform"
      >
        <path d="M4.5 16.25v1.75A2.25 2.25 0 0 0 6.75 20.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-1.75" />
      </svg>
      <span
        data-tray-glow
        className="pointer-events-none absolute bottom-[2px] h-[1.5px] w-2.5 rounded-full bg-white/85 opacity-0 will-change-transform"
      />
    </span>
  )

  const sheenLayer = (
    <span
      data-sheen
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-0 w-16 -skew-x-[22deg] opacity-0"
      style={{
        background:
          "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.16) 50%, transparent 100%)",
      }}
    />
  )

  const isPrimary = variant === "primary"

  return (
    <motion.a
      ref={scope}
      href={href}
      download
      aria-label="Download Tayyab's Full Stack Developer CV (PDF)"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onFocus={handleFocus}
      onClick={handleClick}
      whileHover={reducedMotion ? undefined : { scale: 1.03, y: -2 }}
      whileTap={reducedMotion ? undefined : { scale: 0.96, y: 0 }}
      transition={IOS_TAP_SPRING}
      className={cn(
        isPrimary
          ? cn(ctaPrimaryClassName, "group cursor-pointer")
          : cn(
              "group relative isolate inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full border-0",
              "py-[0.43rem] pl-[0.48rem] pr-[1.12rem]",
              "text-[0.86rem] leading-none font-semibold whitespace-nowrap text-slate-200 no-underline",
              "bg-[rgba(6,8,24,0.46)] backdrop-blur-[18px] backdrop-saturate-[175%]",
              "shadow-[0_8px_24px_rgba(0,0,0,0.42)]",
              "transition-[background-color,color,box-shadow] duration-300 ease-out",
              "hover:bg-[rgba(16,22,42,0.7)] hover:text-white",
              "hover:shadow-[0_14px_34px_rgba(0,0,0,0.56),0_0_24px_rgba(255,255,255,0.08)]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/45 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020106]",
            ),
        className,
      )}
    >
      {!isPrimary && (
        <IosGlassRim
          variant="pill"
          className="opacity-90 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
      {sheenLayer}
      <IosSpecularPulseLayer pulse={pulse} reducedMotion={reducedMotion} />

      {isPrimary ? (
        <>
          <span className="relative z-[1] tracking-[0.005em]">{label}</span>
          <span className="relative z-[1] inline-flex items-center justify-center">
            {downloadIcon}
          </span>
        </>
      ) : (
        <>
          <span
            aria-hidden="true"
            className="relative z-[1] inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-slate-200 transition-colors duration-300 group-hover:bg-white/[0.13] group-hover:text-white"
          >
            <IosGlassRim
              variant="pill"
              className="opacity-70 transition-opacity duration-300 group-hover:opacity-100"
            />
            {downloadIcon}
          </span>
          <span className="relative z-[1] tracking-[0.005em]">{label}</span>
        </>
      )}
    </motion.a>
  )
}
