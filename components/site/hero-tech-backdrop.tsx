"use client"

import { motion, useReducedMotion } from "framer-motion"
import { type ComponentType, type CSSProperties, useEffect, useRef } from "react"
import {
  SiDocker,
  SiExpo,
  SiFastapi,
  SiGit,
  SiLeetcode,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si"

const GRID_TILE_SIZE = 56

const SHIMMER_TILES: readonly {
  col: number
  row: number
  bg: string
  border: string
  delay: number
  duration: number
  idleOpacity: number
}[] = [
  { col: -9, row: 1, bg: "rgba(167,139,250,0.06)", border: "rgba(167,139,250,0.14)", delay: 0.4, duration: 6.4, idleOpacity: 0.35 },
  { col: -7, row: 2, bg: "rgba(255,255,255,0.045)", border: "rgba(255,255,255,0.11)", delay: 2.1, duration: 7.2, idleOpacity: 0.25 },
  { col: -5, row: 1, bg: "rgba(56,214,255,0.06)", border: "rgba(56,214,255,0.15)", delay: 1.2, duration: 5.8, idleOpacity: 0.3 },
  { col: -4, row: 3, bg: "rgba(255,255,255,0.04)", border: "rgba(255,255,255,0.1)", delay: 3.4, duration: 6.8, idleOpacity: 0.2 },
  { col: -2, row: 2, bg: "rgba(167,139,250,0.055)", border: "rgba(167,139,250,0.13)", delay: 0.9, duration: 7.8, idleOpacity: 0.32 },
  { col: 1, row: 1, bg: "rgba(255,255,255,0.045)", border: "rgba(255,255,255,0.11)", delay: 2.8, duration: 6.2, idleOpacity: 0.26 },
  { col: 3, row: 2, bg: "rgba(56,214,255,0.065)", border: "rgba(56,214,255,0.16)", delay: 0.2, duration: 5.4, idleOpacity: 0.35 },
  { col: 5, row: 1, bg: "rgba(167,139,250,0.06)", border: "rgba(167,139,250,0.14)", delay: 4.1, duration: 7.0, idleOpacity: 0.28 },
  { col: 6, row: 3, bg: "rgba(255,255,255,0.04)", border: "rgba(255,255,255,0.1)", delay: 1.7, duration: 6.6, idleOpacity: 0.22 },
  { col: 8, row: 2, bg: "rgba(56,214,255,0.055)", border: "rgba(56,214,255,0.14)", delay: 5.1, duration: 7.6, idleOpacity: 0.3 },
  { col: -8, row: 4, bg: "rgba(56,214,255,0.045)", border: "rgba(56,214,255,0.11)", delay: 2.4, duration: 7.4, idleOpacity: 0.22 },
  { col: -3, row: 5, bg: "rgba(167,139,250,0.045)", border: "rgba(167,139,250,0.11)", delay: 0.6, duration: 8.2, idleOpacity: 0.2 },
  { col: 2, row: 4, bg: "rgba(255,255,255,0.035)", border: "rgba(255,255,255,0.09)", delay: 3.9, duration: 7.0, idleOpacity: 0.18 },
  { col: 7, row: 6, bg: "rgba(56,214,255,0.038)", border: "rgba(56,214,255,0.1)", delay: 1.5, duration: 8.6, idleOpacity: 0.16 },
  { col: -6, row: 7, bg: "rgba(167,139,250,0.032)", border: "rgba(167,139,250,0.085)", delay: 4.6, duration: 8.0, idleOpacity: 0.15 },
]

const SEAM_TRACES = [
  {
    top: 112,
    duration: 7,
    delay: 0.4,
    gradient:
      "linear-gradient(90deg, transparent 0%, rgba(139,92,246,0.45) 38%, rgba(255,255,255,0.78) 54%, rgba(56,214,255,0.48) 70%, transparent 100%)",
  },
  {
    top: 168,
    duration: 9.5,
    delay: 3.1,
    gradient:
      "linear-gradient(90deg, transparent 0%, rgba(56,214,255,0.42) 34%, rgba(255,255,255,0.72) 52%, rgba(167,139,250,0.42) 72%, transparent 100%)",
  },
  {
    top: 224,
    duration: 11.5,
    delay: 1.8,
    gradient:
      "linear-gradient(90deg, transparent 0%, rgba(167,139,250,0.34) 36%, rgba(255,255,255,0.58) 52%, rgba(56,214,255,0.36) 68%, transparent 100%)",
  },
  {
    top: 336,
    duration: 13.5,
    delay: 4.4,
    gradient:
      "linear-gradient(90deg, transparent 0%, rgba(56,214,255,0.24) 36%, rgba(255,255,255,0.42) 52%, rgba(167,139,250,0.24) 68%, transparent 100%)",
  },
] as const

const BASE_GRID_STYLE: CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, rgba(255,255,255,0.042) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.042) 1px, transparent 1px)",
  backgroundSize: `${GRID_TILE_SIZE}px ${GRID_TILE_SIZE}px`,
  backgroundPosition: "50% 0px",
}

const SPECULAR_GRID_STYLE: CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.18) 1px, transparent 1px), radial-gradient(circle at 50% 50%, rgba(124,58,237,0.12), rgba(56,214,255,0.08) 45%, transparent 72%)",
  backgroundSize: `${GRID_TILE_SIZE}px ${GRID_TILE_SIZE}px, ${GRID_TILE_SIZE}px ${GRID_TILE_SIZE}px, 100% 100%`,
  backgroundPosition: "50% 0px, 50% 0px, 0 0",
  opacity: "var(--spot-o, 0)",
  WebkitMaskImage:
    "radial-gradient(240px circle at var(--spot-x, 50%) var(--spot-y, 35%), #000 0%, transparent 76%)",
  maskImage:
    "radial-gradient(240px circle at var(--spot-x, 50%) var(--spot-y, 35%), #000 0%, transparent 76%)",
}

const TOP_MASK_STYLE: CSSProperties = {
  WebkitMaskImage:
    "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.72) 38%, rgba(0,0,0,0.34) 62%, rgba(0,0,0,0.08) 80%, transparent 94%)",
  maskImage:
    "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.72) 38%, rgba(0,0,0,0.34) 62%, rgba(0,0,0,0.08) 80%, transparent 94%)",
}

export function HeroTopAtmosphere() {
  const reducedMotion = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const header = container?.parentElement
    if (!container || !header) return

    let rafId: number | null = null
    let nextX = 0
    let nextY = 0
    let visible = false

    const flush = () => {
      rafId = null
      container.style.setProperty("--spot-x", `${nextX.toFixed(1)}px`)
      container.style.setProperty("--spot-y", `${nextY.toFixed(1)}px`)
      container.style.setProperty("--spot-o", visible ? "1" : "0")
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return
      const rect = container.getBoundingClientRect()
      nextX = event.clientX - rect.left
      nextY = event.clientY - rect.top
      visible =
        nextY >= -24 &&
        nextY <= rect.height + 40 &&
        nextX >= -40 &&
        nextX <= rect.width + 40
      if (rafId === null) {
        rafId = window.requestAnimationFrame(flush)
      }
    }

    const onPointerLeave = () => {
      visible = false
      if (rafId === null) {
        rafId = window.requestAnimationFrame(flush)
      }
    }

    header.addEventListener("pointermove", onPointerMove, { passive: true })
    header.addEventListener("pointerleave", onPointerLeave, { passive: true })

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
      header.removeEventListener("pointermove", onPointerMove)
      header.removeEventListener("pointerleave", onPointerLeave)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden select-none"
      style={{ "--spot-x": "50%", "--spot-y": "35%", "--spot-o": "0" } as CSSProperties}
    >
      {/* 1. Overhead studio volumetric spotlight wash */}
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                x: ["-3%", "3%", "-3%"],
                opacity: [0.8, 1, 0.8],
                scale: [1, 1.04, 1],
              }
        }
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -top-24 left-1/2 h-[460px] w-[min(150vw,1560px)] -translate-x-1/2 rounded-full blur-3xl will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse 46% 62% at 34% 48%, rgba(139,92,246,0.16) 0%, transparent 72%), radial-gradient(ellipse 44% 60% at 66% 46%, rgba(14,165,233,0.14) 0%, transparent 72%)",
        }}
      />

      {/* 2. Base precision architectural tile matrix (zero dots) */}
      <div className="pointer-events-none absolute inset-0" style={TOP_MASK_STYLE}>
        <div className="pointer-events-none absolute inset-0" style={BASE_GRID_STYLE} />

        {/* 4. Softly shimmering grid-aligned glass tiles */}
        {SHIMMER_TILES.map((tile) => (
          <motion.span
            key={`${tile.col}-${tile.row}`}
            initial={reducedMotion ? { opacity: tile.idleOpacity } : { opacity: 0 }}
            animate={reducedMotion ? { opacity: tile.idleOpacity } : { opacity: [0, 1, 0] }}
            transition={
              reducedMotion
                ? undefined
                : {
                    duration: tile.duration,
                    delay: tile.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
            className="pointer-events-none absolute"
            style={{
              width: GRID_TILE_SIZE,
              height: GRID_TILE_SIZE,
              left: `calc(50% + ${tile.col * GRID_TILE_SIZE - GRID_TILE_SIZE / 2}px)`,
              top: tile.row * GRID_TILE_SIZE,
              backgroundColor: tile.bg,
              boxShadow: `inset 0 0 0 1px ${tile.border}`,
            }}
          />
        ))}

        {/* 5. Crisp fiber-optic seam light traces gliding along grid rows */}
        {!reducedMotion
          ? SEAM_TRACES.map((trace) => (
              <motion.span
                key={trace.top}
                initial={{ x: "-20%" }}
                animate={{ x: "115vw" }}
                transition={{
                  duration: trace.duration,
                  delay: trace.delay,
                  repeat: Infinity,
                  repeatDelay: 2.2,
                  ease: "linear",
                }}
                className="pointer-events-none absolute left-0 h-px w-44 will-change-transform"
                style={{
                  top: trace.top,
                  background: trace.gradient,
                }}
              />
            ))
          : null}
      </div>

      {/* 3. Interactive cursor-reactive specular grid reveal */}
      <div className="pointer-events-none absolute inset-0" style={TOP_MASK_STYLE}>
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={SPECULAR_GRID_STYLE}
        />
      </div>
    </div>
  )
}

type OrbitIconItem = {
  id: string
  Icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>
  iconClassName: string
  orbit: 0 | 1 | 2
  phase: number
}

const ORBIT_RINGS = [
  {
    radiusFactor: 1.15,
    tiltX: 1.14,
    tiltZ: -0.32,
    spinSpeed: 0.08,
    orbitSpeed: 0.16,
    rgb: "167, 139, 250",
    baseAlpha: 0.34,
    lineWidth: 1.15,
    cometSpeed: 0.34,
    cometOffset: 0.12,
  },
  {
    radiusFactor: 0.94,
    tiltX: 1.06,
    tiltZ: 0.42,
    spinSpeed: -0.1,
    orbitSpeed: -0.2,
    rgb: "56, 214, 255",
    baseAlpha: 0.36,
    lineWidth: 1.15,
    cometSpeed: -0.4,
    cometOffset: 0.56,
  },
  {
    radiusFactor: 0.74,
    tiltX: 1.24,
    tiltZ: -0.06,
    spinSpeed: 0.06,
    orbitSpeed: 0.24,
    rgb: "226, 232, 240",
    baseAlpha: 0.24,
    lineWidth: 1.0,
    cometSpeed: 0.48,
    cometOffset: 0.82,
  },
] as const

const ORBIT_ICONS: readonly OrbitIconItem[] = [
  // Ring 0 (outer violet halo, 5 icons)
  {
    id: "react",
    Icon: SiReact,
    iconClassName: "size-[16px] text-[#38D6FF] drop-shadow-[0_0_8px_rgba(56,214,255,0.65)] sm:size-[18px]",
    orbit: 0,
    phase: (Math.PI * 2 * 0) / 5,
  },
  {
    id: "nextjs",
    Icon: SiNextdotjs,
    iconClassName: "size-[15px] text-white/95 sm:size-[17px]",
    orbit: 0,
    phase: (Math.PI * 2 * 1) / 5,
  },
  {
    id: "typescript",
    Icon: SiTypescript,
    iconClassName: "size-[15px] text-[#3B82F6] drop-shadow-[0_0_8px_rgba(59,130,246,0.6)] sm:size-[16px]",
    orbit: 0,
    phase: (Math.PI * 2 * 2) / 5,
  },
  {
    id: "nodejs",
    Icon: SiNodedotjs,
    iconClassName: "size-[16px] text-[#45E07A] drop-shadow-[0_0_8px_rgba(69,224,122,0.6)] sm:size-[18px]",
    orbit: 0,
    phase: (Math.PI * 2 * 3) / 5,
  },
  {
    id: "tailwind",
    Icon: SiTailwindcss,
    iconClassName: "size-[16px] text-[#38BDF8] drop-shadow-[0_0_8px_rgba(56,189,248,0.6)] sm:size-[18px]",
    orbit: 0,
    phase: (Math.PI * 2 * 4) / 5,
  },
  // Ring 1 (mid cyan halo, 5 icons)
  {
    id: "postgresql",
    Icon: SiPostgresql,
    iconClassName: "size-[16px] text-[#60A5FA] drop-shadow-[0_0_8px_rgba(96,165,250,0.6)] sm:size-[17px]",
    orbit: 1,
    phase: (Math.PI * 2 * 0) / 5 + 0.35,
  },
  {
    id: "supabase",
    Icon: SiSupabase,
    iconClassName: "size-[15px] text-[#3ECF8E] drop-shadow-[0_0_8px_rgba(62,207,142,0.6)] sm:size-[16px]",
    orbit: 1,
    phase: (Math.PI * 2 * 1) / 5 + 0.35,
  },
  {
    id: "expo",
    Icon: SiExpo,
    iconClassName: "size-[15px] text-white/95 sm:size-[16px]",
    orbit: 1,
    phase: (Math.PI * 2 * 2) / 5 + 0.35,
  },
  {
    id: "docker",
    Icon: SiDocker,
    iconClassName: "size-[16px] text-[#2496ED] drop-shadow-[0_0_8px_rgba(36,150,237,0.6)] sm:size-[18px]",
    orbit: 1,
    phase: (Math.PI * 2 * 3) / 5 + 0.35,
  },
  {
    id: "python",
    Icon: SiPython,
    iconClassName: "size-[15px] text-[#FACC15] drop-shadow-[0_0_8px_rgba(250,204,21,0.55)] sm:size-[16px]",
    orbit: 1,
    phase: (Math.PI * 2 * 4) / 5 + 0.35,
  },
  // Ring 2 (inner silver-glass halo, 4 icons)
  {
    id: "fastapi",
    Icon: SiFastapi,
    iconClassName: "size-[15px] text-[#10B981] drop-shadow-[0_0_8px_rgba(16,185,129,0.6)] sm:size-[16px]",
    orbit: 2,
    phase: (Math.PI * 2 * 0) / 4 + 0.4,
  },
  {
    id: "redis",
    Icon: SiRedis,
    iconClassName: "size-[15px] text-[#F87171] drop-shadow-[0_0_8px_rgba(248,113,113,0.6)] sm:size-[16px]",
    orbit: 2,
    phase: (Math.PI * 2 * 1) / 4 + 0.4,
  },
  {
    id: "git",
    Icon: SiGit,
    iconClassName: "size-[15px] text-[#FB923C] drop-shadow-[0_0_8px_rgba(251,146,60,0.6)] sm:size-[16px]",
    orbit: 2,
    phase: (Math.PI * 2 * 2) / 4 + 0.4,
  },
  {
    id: "leetcode",
    Icon: SiLeetcode,
    iconClassName: "size-[15px] text-[#FACC15] drop-shadow-[0_0_8px_rgba(250,204,21,0.55)] sm:size-[16px]",
    orbit: 2,
    phase: (Math.PI * 2 * 3) / 4 + 0.4,
  },
]

type Point3D = { x: number; y: number; z: number }
type Projected2D = { x: number; y: number; z: number; scale: number }

function projectPoint(
  p: Point3D,
  cx: number,
  cy: number,
  radius: number,
  fov = 2.9,
): Projected2D {
  const persp = fov / (fov - p.z)
  return {
    x: cx + p.x * radius * persp,
    y: cy + p.y * radius * persp,
    z: p.z,
    scale: persp,
  }
}

function orbitPoint3D(
  angle: number,
  radiusFactor: number,
  tiltX: number,
  tiltZ: number,
  yaw: number,
): Point3D {
  const local: Point3D = {
    x: Math.cos(angle) * radiusFactor,
    y: Math.sin(angle) * radiusFactor,
    z: 0,
  }
  const cx = Math.cos(tiltX)
  const sx = Math.sin(tiltX)
  const y1 = local.y * cx
  const z1 = local.y * sx

  const cz = Math.cos(tiltZ)
  const sz = Math.sin(tiltZ)
  const x2 = local.x * cz - y1 * sz
  const y2 = local.x * sz + y1 * cz

  const cy = Math.cos(yaw)
  const sy = Math.sin(yaw)
  return {
    x: x2 * cy + z1 * sy,
    y: y2,
    z: -x2 * sy + z1 * cy,
  }
}

export function HeroPortraitOrbitGraph() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const iconRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let width = 0
    let height = 0
    let rafId: number | null = null
    let inView = true
    let tabVisible = document.visibilityState === "visible"
    let lastTime = performance.now()
    let elapsed = 0

    const resize = () => {
      const rect = container.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height)

      const isCompact = width < 460
      const cx = width * 0.5
      const cy = height * (isCompact ? 0.34 : 0.39)
      const radius = isCompact
        ? Math.min(width * 0.43, height * 0.36)
        : Math.min(width * 0.42, height * 0.41, 290)
      const halfMedallion = window.innerWidth < 640 ? 18 : 20

      // 3 sleek counter-tilted 3D gyroscopic orbital ellipses with depth fading
      const ringSegments = 80
      for (const ring of ORBIT_RINGS) {
        const yaw = t * ring.spinSpeed
        ctx.lineWidth = ring.lineWidth
        let prev = projectPoint(
          orbitPoint3D(0, ring.radiusFactor, ring.tiltX, ring.tiltZ, yaw),
          cx,
          cy,
          radius,
        )
        for (let s = 1; s <= ringSegments; s++) {
          const angle = (s / ringSegments) * Math.PI * 2
          const curr = projectPoint(
            orbitPoint3D(angle, ring.radiusFactor, ring.tiltX, ring.tiltZ, yaw),
            cx,
            cy,
            radius,
          )
          const depthNorm = Math.max(0, Math.min(1, ((prev.z + curr.z) * 0.5 + 1.2) / 2.4))
          const alpha = ring.baseAlpha * (0.3 + depthNorm * 0.9)
          ctx.strokeStyle = `rgba(${ring.rgb}, ${alpha.toFixed(3)})`
          ctx.beginPath()
          ctx.moveTo(prev.x, prev.y)
          ctx.lineTo(curr.x, curr.y)
          ctx.stroke()
          prev = curr
        }

        // Subtle traveling specular spark gliding cleanly along each orbital ring
        const sparkAngle = (t * ring.cometSpeed + ring.cometOffset * Math.PI * 2)
        const sparkProj = projectPoint(
          orbitPoint3D(sparkAngle, ring.radiusFactor, ring.tiltX, ring.tiltZ, yaw),
          cx,
          cy,
          radius,
        )
        const sparkDepth = Math.max(0.2, Math.min(1, (sparkProj.z + 1.2) / 2.4))
        const glow = ctx.createRadialGradient(
          sparkProj.x,
          sparkProj.y,
          0,
          sparkProj.x,
          sparkProj.y,
          11,
        )
        glow.addColorStop(0, `rgba(${ring.rgb}, ${(0.78 * sparkDepth).toFixed(3)})`)
        glow.addColorStop(1, `rgba(${ring.rgb}, 0)`)
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(sparkProj.x, sparkProj.y, 11, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = `rgba(255, 255, 255, ${(0.85 * sparkDepth).toFixed(3)})`
        ctx.beginPath()
        ctx.arc(sparkProj.x, sparkProj.y, 1.5, 0, Math.PI * 2)
        ctx.fill()
      }

      // Position 14 orbital stack medallions across all 3 rings
      for (let i = 0; i < ORBIT_ICONS.length; i++) {
        const item = ORBIT_ICONS[i]
        const ring = ORBIT_RINGS[item.orbit]
        const angle = item.phase + t * ring.orbitSpeed
        const yaw = t * ring.spinSpeed
        const p3d = orbitPoint3D(angle, ring.radiusFactor, ring.tiltX, ring.tiltZ, yaw)
        const proj = projectPoint(p3d, cx, cy, radius)

        const el = iconRefs.current[i]
        if (el) {
          const depthNorm = Math.max(0, Math.min(1, (proj.z + 1.18) / 2.36))
          const scale = 0.72 + depthNorm * 0.34
          const opacity = 0.4 + depthNorm * 0.58
          el.style.transform = `translate3d(${(proj.x - halfMedallion).toFixed(2)}px, ${(proj.y - halfMedallion).toFixed(2)}px, 0) scale(${scale.toFixed(3)})`
          el.style.opacity = opacity.toFixed(3)
          el.style.zIndex = String(Math.round(depthNorm * 20))
        }
      }
    }

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    const tick = (now: number) => {
      if (!inView || !tabVisible) {
        rafId = null
        return
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
      lastTime = now
      elapsed += dt
      drawFrame(elapsed)
      rafId = requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (prefersReduced || rafId !== null || !inView || !tabVisible) return
      lastTime = performance.now()
      rafId = requestAnimationFrame(tick)
    }

    resize()
    drawFrame(elapsed)

    const resizeObserver = new ResizeObserver(() => {
      resize()
      drawFrame(elapsed)
    })
    resizeObserver.observe(container)

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        inView = entry.isIntersecting
        if (inView && tabVisible) {
          startLoop()
        } else {
          stopLoop()
        }
      },
      { threshold: 0.01 },
    )
    intersectionObserver.observe(container)

    const onVisibilityChange = () => {
      tabVisible = document.visibilityState === "visible"
      if (tabVisible && inView) {
        startLoop()
      } else {
        stopLoop()
      }
    }
    document.addEventListener("visibilitychange", onVisibilityChange)

    startLoop()

    return () => {
      stopLoop()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      document.removeEventListener("visibilitychange", onVisibilityChange)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-4 -top-10 bottom-8 z-[1] select-none sm:-inset-x-8 sm:-top-12 lg:-inset-x-16 lg:-top-14 lg:bottom-4"
    >
      <div
        className="pointer-events-none absolute top-[38%] left-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:h-[440px] sm:w-[440px] lg:h-[520px] lg:w-[520px]"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.18) 0%, rgba(14,165,233,0.12) 45%, transparent 72%)",
        }}
      />

      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 size-full"
      />

      <div className="pointer-events-none absolute inset-0">
        {ORBIT_ICONS.map(({ id, Icon, iconClassName }, index) => (
          <span
            key={id}
            ref={(el) => {
              iconRefs.current[index] = el
            }}
            style={{ opacity: 0, left: 0, top: 0 }}
            className="pointer-events-none absolute inline-flex size-9 items-center justify-center rounded-full border border-white/[0.2] bg-[linear-gradient(155deg,rgba(20,26,52,0.92)_0%,rgba(6,9,22,0.95)_100%)] shadow-[0_8px_24px_rgba(0,0,0,0.56),inset_0_1px_0_rgba(255,255,255,0.18)] will-change-transform select-none [-webkit-user-drag:none] sm:size-10"
          >
            <Icon className={iconClassName} aria-hidden={true} />
          </span>
        ))}
      </div>
    </div>
  )
}
