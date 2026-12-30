"use client"

import {
  type PointerEvent as ReactPointerEvent,
  useEffect,
  useRef,
  useState,
} from "react"

import { TechIcon } from "@/components/site/tech-stack-icons"
import {
  techStackCategories,
  type TechStackIconKey,
} from "@/lib/data/tech-stack"
import { cn } from "@/lib/utils"

type GraphNode = {
  name: string
  icon?: string
  iconKey?: TechStackIconKey
  categoryId: string
  categoryLabel: string
}

type NodeSelectionSpec = {
  categoryId: string
  name: string
  overrideIconKey?: TechStackIconKey
}

const NODE_SPECS: readonly NodeSelectionSpec[] = [
  { categoryId: "frontend", name: "React 19" },
  { categoryId: "frontend", name: "Next.js (App Router)" },
  { categoryId: "frontend", name: "TypeScript" },
  { categoryId: "frontend", name: "JavaScript (ES6+)" },
  { categoryId: "frontend", name: "Tailwind CSS" },
  { categoryId: "frontend", name: "Framer Motion" },
  { categoryId: "mobile", name: "React Native", overrideIconKey: "mobile" },
  { categoryId: "mobile", name: "Expo SDK & EAS Build" },
  { categoryId: "mobile", name: "SQLite (Offline-First)" },
  { categoryId: "mobile", name: "Biometric Auth & Local APIs" },
  { categoryId: "backend", name: "Node.js" },
  { categoryId: "backend", name: "Express.js" },
  { categoryId: "backend", name: "FastAPI" },
  { categoryId: "backend", name: "Socket.IO & WebSockets" },
  { categoryId: "backend", name: "WebRTC (P2P Channels)" },
  { categoryId: "data", name: "PostgreSQL" },
  { categoryId: "data", name: "Supabase (Auth & RLS)" },
  { categoryId: "data", name: "MongoDB" },
  { categoryId: "data", name: "Redis (Caching & OTP)" },
  { categoryId: "data", name: "Docker" },
  { categoryId: "ai", name: "C++ (1,150+ LeetCode)" },
  { categoryId: "ai", name: "Python" },
  { categoryId: "ai", name: "OpenAI & LLM APIs" },
  { categoryId: "ai", name: "PyTorch" },
]

const GRAPH_NODES: readonly GraphNode[] = NODE_SPECS.map((spec) => {
  const category = techStackCategories.find((c) => c.id === spec.categoryId)
  const item = category?.items.find((entry) => entry.name === spec.name)
  if (!category || !item) {
    return {
      name: spec.name,
      iconKey: spec.overrideIconKey,
      categoryId: spec.categoryId,
      categoryLabel: spec.categoryId,
    }
  }
  return {
    name: item.name,
    icon: spec.overrideIconKey ? undefined : item.icon,
    iconKey: spec.overrideIconKey ?? item.iconKey,
    categoryId: category.id,
    categoryLabel: category.shortLabel,
  }
})

type Point3D = { x: number; y: number; z: number }

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))
const SPHERE_POINTS: readonly Point3D[] = GRAPH_NODES.map((_, i) => {
  const count = GRAPH_NODES.length
  const y = 1 - (i / (count - 1)) * 2
  const r = Math.sqrt(Math.max(0, 1 - y * y))
  const theta = GOLDEN_ANGLE * i
  return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r }
})

type GraphEdge = { a: number; b: number; sameCategory: boolean }

const SPHERE_EDGES: readonly GraphEdge[] = (() => {
  const edges: GraphEdge[] = []
  for (let i = 0; i < SPHERE_POINTS.length; i++) {
    for (let j = i + 1; j < SPHERE_POINTS.length; j++) {
      const dx = SPHERE_POINTS[i].x - SPHERE_POINTS[j].x
      const dy = SPHERE_POINTS[i].y - SPHERE_POINTS[j].y
      const dz = SPHERE_POINTS[i].z - SPHERE_POINTS[j].z
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)
      const sameCategory = GRAPH_NODES[i].categoryId === GRAPH_NODES[j].categoryId
      if ((sameCategory && dist < 1.18) || (!sameCategory && dist < 0.78)) {
        edges.push({ a: i, b: j, sameCategory })
      }
    }
  }
  return edges
})()

const INITIAL_ROT_X = 0.28
const INITIAL_ROT_Y = 0.45
const BASE_VEL_Y = 0.0042
const BASE_VEL_X = 0.001
const PERSP_DIST = 2.6

function rotatePointInPlace(p: Point3D, angleY: number, angleX: number) {
  if (angleY !== 0) {
    const cosY = Math.cos(angleY)
    const sinY = Math.sin(angleY)
    const x1 = p.x * cosY + p.z * sinY
    const z1 = -p.x * sinY + p.z * cosY
    p.x = x1
    p.z = z1
  }
  if (angleX !== 0) {
    const cosX = Math.cos(angleX)
    const sinX = Math.sin(angleX)
    const y2 = p.y * cosX + p.z * sinX
    const z2 = -p.y * sinX + p.z * cosX
    p.y = y2
    p.z = z2
  }
}

function rotatePoints(points: Point3D[], angleY: number, angleX: number) {
  if (angleY === 0 && angleX === 0) return
  const cosY = Math.cos(angleY)
  const sinY = Math.sin(angleY)
  const cosX = Math.cos(angleX)
  const sinX = Math.sin(angleX)

  for (let i = 0; i < points.length; i++) {
    const p = points[i]
    const x1 = p.x * cosY + p.z * sinY
    const z1 = -p.x * sinY + p.z * cosY
    const y2 = p.y * cosX + z1 * sinX
    const z2 = -p.y * sinX + z1 * cosX
    p.x = x1
    p.y = y2
    p.z = z2
  }
}

function projectPoint(p: Point3D) {
  const scale = PERSP_DIST / (PERSP_DIST - p.z * 0.65)
  return { x: p.x * scale, y: p.y * scale, z: p.z, scale }
}

const INITIAL_ROTATED_POINTS: readonly Point3D[] = SPHERE_POINTS.map((src) => {
  const p = { x: src.x, y: src.y, z: src.z }
  rotatePointInPlace(p, INITIAL_ROT_Y, INITIAL_ROT_X)
  return p
})

const INITIAL_PROJECTED = INITIAL_ROTATED_POINTS.map((p) => projectPoint(p))

type TechSphereGraphProps = {
  activeCategoryId: string
  highlightedSkill: string | null
  onSelectCategory: (categoryId: string) => void
  onHoverSkill: (skillName: string | null) => void
  className?: string
}

export function TechSphereGraph({
  activeCategoryId,
  highlightedSkill,
  onSelectCategory,
  onHoverSkill,
  className,
}: TechSphereGraphProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([])

  const activeCategoryRef = useRef(activeCategoryId)
  const highlightedSkillRef = useRef(highlightedSkill)
  const isGraphHoveredRef = useRef(false)
  const isDraggingRef = useRef(false)
  const dragMovedRef = useRef(false)
  const dragStartRef = useRef({ x: 0, y: 0 })
  const pointsRef = useRef<Point3D[] | null>(null)
  const velRef = useRef({ x: BASE_VEL_X, y: BASE_VEL_Y })
  const sizeRef = useRef({ w: 0, h: 0 })
  const drawFrameRef = useRef<() => void>(() => {})
  const wakeLoopRef = useRef<() => void>(() => {})

  const [isDraggingState, setIsDraggingState] = useState(false)

  useEffect(() => {
    activeCategoryRef.current = activeCategoryId
    drawFrameRef.current()
  }, [activeCategoryId])

  useEffect(() => {
    highlightedSkillRef.current = highlightedSkill
    drawFrameRef.current()
  }, [highlightedSkill])

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let inView = true
    let rafId: number | null = null

    const syncSize = () => {
      const rect = container.getBoundingClientRect()
      const w = Math.max(1, rect.width)
      const h = Math.max(1, rect.height)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      sizeRef.current = { w, h }
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    if (!pointsRef.current) {
      pointsRef.current = INITIAL_ROTATED_POINTS.map((p) => ({
        x: p.x,
        y: p.y,
        z: p.z,
      }))
    }

    const drawFrame = () => {
      const { w, h } = sizeRef.current
      const points = pointsRef.current
      if (w <= 1 || h <= 1 || !points) return

      const cx = w * 0.5
      const cy = h * 0.48
      const radius = Math.min(w, h) * 0.34
      const activeCat = activeCategoryRef.current
      const highlightName = highlightedSkillRef.current

      const projected = points.map((p) => projectPoint(p))

      ctx.clearRect(0, 0, w, h)

      // Subtle wireframe sphere contour ring
      ctx.beginPath()
      ctx.arc(cx, cy, radius * 1.02, 0, Math.PI * 2)
      ctx.strokeStyle = "rgba(255, 255, 255, 0.055)"
      ctx.lineWidth = 1
      ctx.stroke()

      // Draw depth-aware constellation edges
      for (let i = 0; i < SPHERE_EDGES.length; i++) {
        const edge = SPHERE_EDGES[i]
        const nA = GRAPH_NODES[edge.a]
        const nB = GRAPH_NODES[edge.b]
        const pA = projected[edge.a]
        const pB = projected[edge.b]

        const xA = cx + pA.x * radius
        const yA = cy + pA.y * radius
        const xB = cx + pB.x * radius
        const yB = cy + pB.y * radius

        const avgZ = (pA.z + pB.z) * 0.5
        const depthT = Math.min(1, Math.max(0, (avgZ + 1) * 0.5))

        const isHighlightedEdge =
          highlightName !== null &&
          (nA.name === highlightName || nB.name === highlightName)
        const isActiveCategoryEdge =
          edge.sameCategory &&
          nA.categoryId === activeCat &&
          nB.categoryId === activeCat

        ctx.beginPath()
        ctx.moveTo(xA, yA)
        ctx.lineTo(xB, yB)

        if (isHighlightedEdge) {
          ctx.strokeStyle = `rgba(56, 214, 255, ${(0.28 + depthT * 0.34).toFixed(3)})`
          ctx.lineWidth = 1.4
        } else if (isActiveCategoryEdge) {
          ctx.strokeStyle = `rgba(129, 140, 248, ${(0.14 + depthT * 0.26).toFixed(3)})`
          ctx.lineWidth = 1.15
        } else {
          ctx.strokeStyle = `rgba(255, 255, 255, ${(0.035 + depthT * 0.05).toFixed(3)})`
          ctx.lineWidth = 0.85
        }
        ctx.stroke()
      }

      // Position floating DOM icon orbs directly for crisp SVG/image rendering
      for (let i = 0; i < GRAPH_NODES.length; i++) {
        const el = nodeRefs.current[i]
        if (!el) continue

        const node = GRAPH_NODES[i]
        const p = projected[i]
        const depthT = Math.min(1, Math.max(0, (p.z + 1) * 0.5))
        const isActiveCat = node.categoryId === activeCat
        const isHighlighted = highlightName === node.name

        const dx = p.x * radius
        const dy = p.y * radius
        const baseScale = 0.72 + depthT * 0.34
        const finalScale = isHighlighted
          ? Math.max(baseScale * 1.16, 1.08)
          : isActiveCat
            ? baseScale * 1.04
            : baseScale * 0.94

        const opacity = isHighlighted
          ? 1
          : isActiveCat
            ? 0.58 + depthT * 0.42
            : 0.22 + depthT * 0.34

        el.style.left = "50%"
        el.style.top = "48%"
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${finalScale.toFixed(3)})`
        el.style.opacity = opacity.toFixed(3)
        el.style.zIndex = String(isHighlighted ? 90 : Math.round((p.z + 1.5) * 20))
      }
    }

    drawFrameRef.current = drawFrame

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    const tick = () => {
      rafId = null
      const points = pointsRef.current
      if (isDraggingRef.current || !points) {
        return
      }

      if (isGraphHoveredRef.current) {
        velRef.current.y *= 0.88
        velRef.current.x *= 0.88
        if (Math.abs(velRef.current.y) < 0.00015) velRef.current.y = 0
        if (Math.abs(velRef.current.x) < 0.00015) velRef.current.x = 0
        if (velRef.current.y === 0 && velRef.current.x === 0) {
          return
        }
        rotatePoints(points, velRef.current.y, velRef.current.x)
        drawFrame()
      } else {
        velRef.current.y += (BASE_VEL_Y - velRef.current.y) * 0.04
        velRef.current.x += (BASE_VEL_X - velRef.current.x) * 0.04
        rotatePoints(points, velRef.current.y, velRef.current.x)
        drawFrame()
      }

      if (inView && !reducedMotion) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const startLoop = () => {
      if (!reducedMotion && inView && rafId === null) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    wakeLoopRef.current = startLoop

    syncSize()
    drawFrame()
    startLoop()

    const resizeObserver = new ResizeObserver(() => {
      syncSize()
      drawFrame()
    })
    resizeObserver.observe(container)

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        inView = entry.isIntersecting
        if (inView) {
          startLoop()
        } else {
          stopLoop()
        }
      },
      { threshold: 0.05 },
    )
    intersectionObserver.observe(container)

    return () => {
      stopLoop()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      drawFrameRef.current = () => {}
      wakeLoopRef.current = () => {}
    }
  }, [])

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return
    isDraggingRef.current = true
    dragMovedRef.current = false
    dragStartRef.current = { x: event.clientX, y: event.clientY }
    setIsDraggingState(true)
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !pointsRef.current) return
    const dx = event.clientX - dragStartRef.current.x
    const dy = event.clientY - dragStartRef.current.y
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      dragMovedRef.current = true
    }
    dragStartRef.current = { x: event.clientX, y: event.clientY }
    rotatePoints(pointsRef.current, dx * 0.0085, dy * 0.0085)
    velRef.current.y = dx * 0.0042
    velRef.current.x = dy * 0.0042
    drawFrameRef.current()
  }

  const endDrag = () => {
    if (!isDraggingRef.current) return
    isDraggingRef.current = false
    setIsDraggingState(false)
    wakeLoopRef.current()
  }

  const activeNode = highlightedSkill
    ? GRAPH_NODES.find((node) => node.name === highlightedSkill)
    : undefined

  return (
    <div
      ref={containerRef}
      draggable={false}
      onDragStart={(event) => event.preventDefault()}
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") {
          isGraphHoveredRef.current = true
        }
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={() => {
        isGraphHoveredRef.current = false
        endDrag()
        wakeLoopRef.current()
      }}
      className={cn(
        "relative isolate h-[240px] w-full select-none overflow-hidden rounded-xl sm:h-[280px] lg:h-[340px]",
        "touch-pan-y",
        isDraggingState ? "cursor-grabbing" : "cursor-grab",
        className,
      )}
      aria-label="Interactive 3D constellation graph of core technologies"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(99, 102, 241, 0.14) 0%, rgba(14, 165, 233, 0.06) 42%, transparent 72%)",
        }}
      />

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {GRAPH_NODES.map((node, index) => {
        const p = INITIAL_PROJECTED[index]
        const isActiveCat = node.categoryId === activeCategoryId
        const isHighlighted = highlightedSkill === node.name
        const leftPct = 50 + p.x * 34
        const topPct = 48 + p.y * 34
        const depthT = Math.min(1, Math.max(0, (p.z + 1) * 0.5))
        const initScale = (0.72 + depthT * 0.34) * (isActiveCat ? 1.04 : 0.94)
        const initOpacity = isActiveCat ? 0.58 + depthT * 0.42 : 0.22 + depthT * 0.34

        return (
          <button
            key={node.name}
            ref={(el) => {
              nodeRefs.current[index] = el
            }}
            type="button"
            draggable={false}
            onDragStart={(event) => event.preventDefault()}
            aria-label={`${node.name} - ${node.categoryLabel}`}
            title={node.name}
            onPointerEnter={() => onHoverSkill(node.name)}
            onPointerLeave={() => onHoverSkill(null)}
            onFocus={() => onHoverSkill(node.name)}
            onBlur={() => onHoverSkill(null)}
            onClick={(event) => {
              if (dragMovedRef.current) {
                event.preventDefault()
                return
              }
              onSelectCategory(node.categoryId)
              onHoverSkill(node.name)
            }}
            style={{
              left: `${leftPct.toFixed(2)}%`,
              top: `${topPct.toFixed(2)}%`,
              transform: `translate(-50%, -50%) scale(${initScale.toFixed(3)})`,
              opacity: Number(initOpacity.toFixed(3)),
              zIndex: Math.round((p.z + 1.5) * 20),
            }}
            className={cn(
              "absolute flex size-9 cursor-pointer items-center justify-center rounded-full border-0 p-0 will-change-transform sm:size-10",
              "glass-rim glass-rim-tag bg-[rgba(8,12,28,0.88)] shadow-[0_6px_18px_rgba(0,0,0,0.48)]",
              "transition-[box-shadow,background-color] duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-1 focus-visible:ring-offset-[#020106]",
              isHighlighted &&
                "bg-[rgba(18,28,60,0.96)] shadow-[0_0_20px_rgba(56,214,255,0.45),0_8px_24px_rgba(0,0,0,0.6)]",
            )}
          >
            <TechIcon item={node} size={18} />
          </button>
        )
      })}

      <div className="pointer-events-none absolute right-2 bottom-2 left-2 z-[95] flex justify-center">
        <span className="relative isolate inline-flex items-center gap-1.5 rounded-full border-0 glass-rim glass-rim-tag bg-[rgba(5,8,22,0.82)] px-3 py-1 text-[0.68rem] font-medium text-slate-300 backdrop-blur-[12px]">
          {activeNode ? (
            <>
              <span className="text-white">{activeNode.name}</span>
              <span className="text-slate-500" aria-hidden="true">
                ·
              </span>
              <span className="text-cyan-300/90">{activeNode.categoryLabel}</span>
            </>
          ) : (
            <span>Drag to spin · Click an icon</span>
          )}
        </span>
      </div>
    </div>
  )
}
