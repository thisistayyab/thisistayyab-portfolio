"use client"

import { useEffect, useRef, type ReactNode } from "react"

const COPY_ICON_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block;flex-shrink:0"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>'

const CHECK_ICON_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block;flex-shrink:0"><path d="M20 6 9 17l-5-5"/></svg>'

const BAR_STYLE = {
  position: "sticky",
  left: "0",
  right: "0",
  top: "0",
  height: "0",
  margin: "0",
  padding: "0",
  overflow: "visible",
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "flex-end",
  whiteSpace: "normal",
  pointerEvents: "none",
  zIndex: "2",
} as const

const BASE_BTN_STYLE = {
  pointerEvents: "auto",
  display: "inline-flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  gap: "0.4rem",
  whiteSpace: "nowrap",
  marginTop: "-0.35rem",
  marginRight: "-0.45rem",
  padding: "0.42rem 0.72rem",
  borderRadius: "0.5rem",
  border: "1px solid rgba(255, 255, 255, 0.14)",
  background: "rgba(15, 23, 42, 0.88)",
  backdropFilter: "blur(8px)",
  color: "#cbd5e1",
  fontFamily: "var(--font-outfit), ui-sans-serif, system-ui, sans-serif",
  fontSize: "0.8rem",
  fontWeight: "500",
  lineHeight: "1",
  cursor: "pointer",
  transition: "border-color 150ms ease, background-color 150ms ease, color 150ms ease",
} as const

const HOVER_BTN_STYLE = {
  borderColor: "rgba(255, 255, 255, 0.28)",
  background: "rgba(30, 41, 59, 0.92)",
  color: "#ffffff",
} as const

const COPIED_BTN_STYLE = {
  borderColor: "rgba(16, 185, 129, 0.5)",
  background: "rgba(16, 185, 129, 0.14)",
  color: "#6ee7b7",
} as const

function applyIdleColors(button: HTMLButtonElement) {
  button.style.borderColor = BASE_BTN_STYLE.border.replace("1px solid ", "")
  button.style.background = BASE_BTN_STYLE.background
  button.style.color = BASE_BTN_STYLE.color
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall through to legacy textarea copy when clipboard API is blocked.
    }
  }

  if (typeof document === "undefined") return false
  const textarea = document.createElement("textarea")
  textarea.value = text
  textarea.setAttribute("readonly", "")
  textarea.style.position = "fixed"
  textarea.style.opacity = "0"
  textarea.style.left = "-9999px"
  document.body.appendChild(textarea)
  textarea.select()

  try {
    return document.execCommand("copy")
  } catch {
    return false
  } finally {
    document.body.removeChild(textarea)
  }
}

type BlogProseCodeCopyProps = {
  className?: string
  children: ReactNode
}

/**
 * Enhances server-rendered `<pre><code>` blocks inside blog prose with a
 * top-right frosted-glass Copy button without altering SSR HTML or reparenting nodes.
 */
export function BlogProseCodeCopy({ className, children }: BlogProseCodeCopyProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const injectedBars: HTMLDivElement[] = []
    const prevPositions = new Map<HTMLPreElement, string>()
    const timers = new Map<HTMLButtonElement, number>()
    const preElements = container.querySelectorAll("pre")

    for (const pre of preElements) {
      const codeEl = pre.querySelector("code")
      if (!codeEl || pre.querySelector("[data-code-copy-bar]")) continue

      prevPositions.set(pre, pre.style.position)
      if (!pre.style.position) {
        pre.style.position = "relative"
      }

      const bar = document.createElement("div")
      bar.className = "blog-code-copy-bar"
      bar.setAttribute("data-code-copy-bar", "true")
      Object.assign(bar.style, BAR_STYLE)

      const button = document.createElement("button")
      button.type = "button"
      button.className = "blog-code-copy-btn"
      button.setAttribute("aria-label", "Copy code")
      button.title = "Copy code"
      Object.assign(button.style, BASE_BTN_STYLE)
      button.innerHTML = `${COPY_ICON_SVG}<span style="display:inline-block;line-height:1">Copy</span>`

      button.addEventListener("mouseenter", () => {
        if (button.dataset.copied === "true") return
        Object.assign(button.style, HOVER_BTN_STYLE)
      })

      button.addEventListener("mouseleave", () => {
        if (button.dataset.copied === "true") return
        applyIdleColors(button)
      })

      button.addEventListener("focus", () => {
        if (button.matches(":focus-visible")) {
          button.style.outline = "2px solid rgba(56, 189, 248, 0.75)"
          button.style.outlineOffset = "2px"
        }
      })

      button.addEventListener("blur", () => {
        button.style.outline = ""
        button.style.outlineOffset = ""
      })

      button.addEventListener("click", async () => {
        const text = codeEl.textContent ?? ""
        const ok = await copyTextToClipboard(text)
        if (!ok) return

        const existingTimer = timers.get(button)
        if (existingTimer !== undefined) {
          window.clearTimeout(existingTimer)
        }

        button.dataset.copied = "true"
        button.setAttribute("aria-label", "Copied code")
        button.title = "Copied"
        Object.assign(button.style, COPIED_BTN_STYLE)
        button.innerHTML = `${CHECK_ICON_SVG}<span style="display:inline-block;line-height:1">Copied</span>`

        const timeoutId = window.setTimeout(() => {
          delete button.dataset.copied
          button.setAttribute("aria-label", "Copy code")
          button.title = "Copy code"
          applyIdleColors(button)
          button.innerHTML = `${COPY_ICON_SVG}<span style="display:inline-block;line-height:1">Copy</span>`
          timers.delete(button)
        }, 2000)

        timers.set(button, timeoutId)
      })

      bar.appendChild(button)
      pre.prepend(bar)
      injectedBars.push(bar)
    }

    return () => {
      for (const timeoutId of timers.values()) {
        window.clearTimeout(timeoutId)
      }
      timers.clear()
      for (const bar of injectedBars) {
        bar.remove()
      }
      for (const [pre, prev] of prevPositions.entries()) {
        pre.style.position = prev
      }
    }
  }, [])

  return (
    <div ref={containerRef} className={className} itemProp="articleBody">
      {children}
    </div>
  )
}
