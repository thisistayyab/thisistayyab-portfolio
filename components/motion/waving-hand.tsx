"use client"

import { useAnimate, useReducedMotion } from "framer-motion"
import { useCallback, useEffect, useRef } from "react"

import { cn } from "@/lib/utils"

const INITIAL_DELAY_MS = 900
const REPEAT_INTERVAL_MS = 5500
const WAVE_DURATION_S = 1.45

export function HeroGreetingBadge({ className }: { className?: string }) {
  const [handRef, animate] = useAnimate<HTMLSpanElement>()
  const containerRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  const mountedRef = useRef(false)
  const inViewRef = useRef(true)
  const isWavingRef = useRef(false)
  const timerRef = useRef<number | null>(null)
  const controlsRef = useRef<ReturnType<typeof animate> | null>(null)

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const scheduleNextRef = useRef<(delayMs: number) => void>(() => {})

  const playWave = useCallback(() => {
    const handEl = handRef.current
    if (
      !mountedRef.current ||
      !handEl ||
      reducedMotion ||
      isWavingRef.current ||
      !inViewRef.current
    ) {
      return
    }

    isWavingRef.current = true
    clearTimer()

    const controls = animate(
      handEl,
      {
        rotate: [0, -6, 20, -13, 16, -8, 6, -2, 0],
        y: [0, 0.5, -1.2, -0.4, -1.0, -0.3, -0.4, 0, 0],
        scale: [1, 0.98, 1.06, 1.02, 1.05, 1.01, 1.02, 1, 1],
      },
      {
        duration: WAVE_DURATION_S,
        times: [0, 0.08, 0.24, 0.42, 0.58, 0.72, 0.84, 0.93, 1],
        ease: "easeInOut",
      },
    )
    controlsRef.current = controls

    void controls.finished
      .catch(() => undefined)
      .finally(() => {
        isWavingRef.current = false
        controlsRef.current = null
        if (mountedRef.current && inViewRef.current && !reducedMotion) {
          scheduleNextRef.current(REPEAT_INTERVAL_MS)
        }
      })
  }, [animate, clearTimer, handRef, reducedMotion])

  useEffect(() => {
    scheduleNextRef.current = (delayMs: number) => {
      clearTimer()
      if (!mountedRef.current || reducedMotion || !inViewRef.current) {
        return
      }
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null
        playWave()
      }, delayMs)
    }
  }, [clearTimer, playWave, reducedMotion])

  useEffect(() => {
    mountedRef.current = true
    const container = containerRef.current

    if (reducedMotion || !container) {
      return () => {
        mountedRef.current = false
        clearTimer()
        controlsRef.current?.stop()
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        inViewRef.current = entry.isIntersecting
        if (entry.isIntersecting) {
          if (!isWavingRef.current && timerRef.current === null) {
            scheduleNextRef.current(INITIAL_DELAY_MS)
          }
        } else {
          clearTimer()
        }
      },
      { threshold: 0.1 },
    )

    observer.observe(container)
    scheduleNextRef.current(INITIAL_DELAY_MS)

    return () => {
      mountedRef.current = false
      observer.disconnect()
      clearTimer()
      controlsRef.current?.stop()
      controlsRef.current = null
      isWavingRef.current = false
    }
  }, [clearTimer, reducedMotion])

  return (
    <div
      ref={containerRef}
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") {
          playWave()
        }
      }}
      className={cn(className)}
    >
      <span
        ref={handRef}
        style={{ transformOrigin: "72% 78%" }}
        className="inline-flex select-none will-change-transform drop-shadow-[0_0_10px_rgba(255,212,92,0.65)]"
        aria-hidden="true"
      >
        👋
      </span>
      <span className="text-[0.88rem] font-medium text-white/95">
        Hi, I&apos;m Tayyab
      </span>
    </div>
  )
}
