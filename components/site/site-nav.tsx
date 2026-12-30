"use client"

import {
  LayoutGroup,
  motion,
  type MotionStyle,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"
import { Menu } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { type CSSProperties, useCallback, useEffect, useState } from "react"

import {
  IOS_ACTIVE_PILL_SPRING,
  IOS_TAP_SPRING,
  IosGlassRim,
  IosSpecularPulseLayer,
  useIosTapPulse,
} from "@/components/site/ios-glass"
import { NavOrb } from "@/components/site/nav-orb"
import { OptimizedPicture } from "@/components/site/optimized-picture"
import {
  navMobileLinkActiveClassName,
  navMobileLinkClassName,
  navMobileSheetPanelClassName,
} from "@/components/site/site-styles"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { isBlogPath } from "@/lib/blog/config"
import {
  letsTalkDescription,
  letsTalkHref,
  NAV_AVATAR,
  type NavItem,
  navItems,
  SITE_NAME,
} from "@/lib/site"
import { cn } from "@/lib/utils"

function NavAvatarBrand({ size = "md" }: { size?: "sm" | "md" }) {
  const isSmall = size === "sm"
  const px = isSmall ? 32 : 36

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center",
        isSmall ? "gap-2.5" : "gap-3",
      )}
    >
      <span
        className={cn(
          "relative isolate inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full",
          "bg-[#0a0f1e] shadow-[0_6px_18px_rgba(0,0,0,0.48)]",
          "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/brand:scale-[1.06]",
          isSmall ? "size-8" : "size-9",
        )}
      >
        <IosGlassRim variant="pill" className="z-[2] opacity-95" />
        <OptimizedPicture
          src={NAV_AVATAR}
          alt="Tayyab Aslam"
          width={px}
          height={px}
          priority
          pictureClassName="size-full"
          className="size-full rounded-full object-cover object-center"
        />
      </span>
      <span
        className={cn(
          "font-brand leading-none font-bold tracking-[-0.03em] whitespace-nowrap text-white transition-colors duration-200 group-hover/brand:text-slate-100",
          isSmall ? "text-[0.98rem]" : "text-[1.1rem]",
        )}
      >
        Tayyab
      </span>
    </span>
  )
}

const navLinks = navItems.filter((item) => item.href !== "/contact")
const MotionLink = motion.create(Link)

function useActiveNav() {
  const pathname = usePathname()
  const [testimonialsInView, setTestimonialsInView] = useState(false)

  useEffect(() => {
    if (pathname !== "/") {
      return
    }

    const section = document.getElementById("testimonials")
    if (!section) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) {
          setTestimonialsInView(entry.isIntersecting)
        }
      },
      { rootMargin: "-30% 0px -40% 0px", threshold: 0 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [pathname])

  const isTestimonialsActive = pathname === "/" && testimonialsInView

  const isActive = useCallback(
    (href: string) => {
      if (href === "/#testimonials") {
        return isTestimonialsActive
      }

      if (href === "/") {
        return pathname === "/" && !isTestimonialsActive
      }

      if (href === "/blog") {
        return isBlogPath(pathname)
      }

      return pathname === href
    },
    [isTestimonialsActive, pathname],
  )

  const handleNavSelect = useCallback(
    (href: string) => {
      if (href === "/") {
        setTestimonialsInView(false)
      } else if (href === "/#testimonials" && pathname === "/") {
        setTestimonialsInView(true)
      }
    },
    [pathname],
  )

  return { isActive, handleNavSelect }
}

function DesktopNavItem({
  item,
  index,
  active,
  reducedMotion,
  onSelect,
}: {
  item: NavItem
  index: number
  active: boolean
  reducedMotion: boolean | null
  onSelect: (href: string) => void
}) {
  const { pulse, triggerPulse } = useIosTapPulse()

  return (
    <li
      itemProp="itemListElement"
      itemScope
      itemType="https://schema.org/ListItem"
    >
      <MotionLink
        href={item.href}
        aria-label={item.description}
        title={`${item.description} - ${SITE_NAME}`}
        aria-current={active ? "page" : undefined}
        itemProp="url"
        whileTap={reducedMotion ? undefined : { scale: 0.94 }}
        transition={IOS_TAP_SPRING}
        onPointerDown={triggerPulse}
        onClick={() => onSelect(item.href)}
        className={cn(
          "relative isolate inline-flex shrink-0 items-center justify-center rounded-full leading-none whitespace-nowrap no-underline transition-all duration-300",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
          active
            ? "px-[1.15rem] py-[0.47rem] text-[0.84rem] font-semibold text-white"
            : "px-3.5 py-[0.47rem] text-[0.84rem] font-normal text-[#d8dce8] hover:bg-white/[0.05] hover:text-white",
        )}
      >
        {active && (
          <motion.span
            layoutId="ios-nav-active-pill"
            transition={
              reducedMotion ? { duration: 0.12 } : IOS_ACTIVE_PILL_SPRING
            }
            className="pointer-events-none absolute inset-0 rounded-full bg-[linear-gradient(92deg,#9B22FA_0%,#5346FF_50%,#1296FF_84%,#1BA8FF_100%)] shadow-[0_0_18px_rgba(146,38,252,0.4),5px_0_20px_rgba(18,150,255,0.36),inset_0_1px_4px_rgba(255,255,255,0.18),inset_0_-2px_6px_rgba(10,14,68,0.28)]"
          />
        )}

        <IosSpecularPulseLayer pulse={pulse} reducedMotion={reducedMotion} />

        <span itemProp="name" className="relative z-[2]">
          {item.label}
        </span>
        <meta itemProp="position" content={String(index + 1)} />
      </MotionLink>
    </li>
  )
}

function NavCta({
  active,
  reducedMotion,
  className,
  onClick,
}: {
  active: boolean
  reducedMotion: boolean | null
  className?: string
  onClick?: () => void
}) {
  const { pulse, triggerPulse } = useIosTapPulse()

  return (
    <MotionLink
      href={letsTalkHref}
      aria-label={letsTalkDescription}
      aria-current={active ? "page" : undefined}
      title={`${letsTalkDescription} - ${SITE_NAME}`}
      onClick={onClick}
      onPointerDown={triggerPulse}
      whileTap={reducedMotion ? undefined : { scale: 0.96 }}
      transition={IOS_TAP_SPRING}
      className={cn(
        "nav-cta-glow relative isolate shrink-0 items-center justify-center overflow-hidden rounded-full border-0 px-6 py-[0.7rem] text-[0.84rem] leading-none font-semibold text-white no-underline",
        "bg-[rgba(4,7,26,0.58)] shadow-[0_0_18px_rgba(104,76,204,0.18),0_0_16px_rgba(32,148,236,0.14)]",
        "backdrop-blur-[14px] backdrop-saturate-[150%]",
        "transition-[box-shadow] duration-300 ease-out",
        "hover:shadow-[0_0_26px_rgba(139,92,246,0.34),0_0_24px_rgba(38,188,246,0.26)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
        active &&
          "shadow-[0_0_30px_rgba(168,85,247,0.28),0_0_26px_rgba(56,189,248,0.22),inset_0_1px_0_rgba(255,255,255,0.22)]",
        className,
      )}
    >
      <IosGlassRim variant="pill" className="z-[1]" />
      <IosSpecularPulseLayer pulse={pulse} reducedMotion={reducedMotion} />
      <span className="relative z-[2] inline-flex items-center gap-3">
        <NavOrb />
        <span>Let&apos;s Talk</span>
      </span>
    </MotionLink>
  )
}

function MobileNavItem({
  item,
  active,
  reducedMotion,
  onSelect,
}: {
  item: NavItem
  active: boolean
  reducedMotion: boolean | null
  onSelect: (href: string) => void
}) {
  const { pulse, triggerPulse } = useIosTapPulse()

  return (
    <li>
      <MotionLink
        href={item.href}
        aria-label={item.description}
        aria-current={active ? "page" : undefined}
        onClick={() => onSelect(item.href)}
        onPointerDown={triggerPulse}
        whileTap={
          reducedMotion ? undefined : { scale: 0.96, transition: IOS_TAP_SPRING }
        }
        className={cn(
          navMobileLinkClassName,
          active && navMobileLinkActiveClassName,
        )}
      >
        {!active && <IosGlassRim variant="tile" />}
        <IosSpecularPulseLayer pulse={pulse} reducedMotion={reducedMotion} />
        <span className="relative z-[2]">{item.label}</span>
      </MotionLink>
    </li>
  )
}

export function SiteNav() {
  const [open, setOpen] = useState(false)
  const [brandHidden, setBrandHidden] = useState(false)
  const reducedMotion = useReducedMotion()
  const { isActive, handleNavSelect } = useActiveNav()
  const { scrollY } = useScroll()

  const rawProgress = useTransform(scrollY, [0, 280], [0, 1])
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 120,
    damping: 22,
    mass: 0.4,
  })
  const navProgress = reducedMotion ? rawProgress : smoothProgress

  useMotionValueEvent(scrollY, "change", (latest) => {
    setBrandHidden((prev) => (prev ? latest > 150 : latest > 190))
  })

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      setBrandHidden(window.scrollY > 190)
    })
    return () => cancelAnimationFrame(frameId)
  }, [])

  const handleMobileSelect = useCallback(
    (href: string) => {
      handleNavSelect(href)
      setOpen(false)
    },
    [handleNavSelect],
  )

  return (
    <>
      <motion.nav
        className="pointer-events-none fixed right-0 left-0 z-[1100] flex justify-center [--nav-p:0]"
        style={
          {
            "--nav-p": navProgress,
            top: "calc(var(--nav-p) * 20px)",
            paddingInline: "calc(var(--nav-p) * 16px)",
          } as MotionStyle
        }
        role="navigation"
        aria-label="Main navigation"
        itemScope
        itemType="https://schema.org/SiteNavigationElement"
      >
        <div
          className={cn(
            "pointer-events-auto relative isolate flex w-full min-w-0 items-center",
            "bg-[rgba(2,4,14,0.52)] backdrop-blur-[18px] backdrop-saturate-[175%]",
            "[--pill-w:680px] lg:[--pill-w:836px]",
            "[--px-start:20px] [--px-end:16px] lg:[--px-start:32px] lg:[--px-end:20px]",
          )}
          style={
            {
              maxWidth:
                "calc(100% - max(0px, 100% - var(--pill-w)) * var(--nav-p))",
              borderRadius: "calc(var(--nav-p) * 34px)",
              paddingTop: "calc(14px - var(--nav-p) * 4px)",
              paddingBottom: "calc(14px - var(--nav-p) * 4px)",
              paddingInline:
                "calc(var(--px-start) + (var(--px-end) - var(--px-start)) * var(--nav-p))",
            } as CSSProperties
          }
        >
          <span
            aria-hidden="true"
            style={{ opacity: "calc(1 - var(--nav-p))" } as CSSProperties}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/[0.09]"
          />

          <span
            aria-hidden="true"
            style={{ opacity: "var(--nav-p)" } as CSSProperties}
            className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[rgba(4,7,24,0.22)] shadow-[0_14px_40px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.08)]"
          />

          <span
            aria-hidden="true"
            style={{ opacity: "var(--nav-p)" } as CSSProperties}
            className="pointer-events-none absolute inset-0 z-[1] rounded-[inherit]"
          >
            <IosGlassRim variant="capsule" />
          </span>

          <div className="relative z-[2] flex w-full items-center justify-between gap-4 px-1 lg:hidden">
            <Link
              href="/"
              onClick={() => handleNavSelect("/")}
              className="group/brand inline-flex min-w-0 items-center py-0.5 pr-2 no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
              aria-label={`Go to home page - ${SITE_NAME}`}
            >
              <NavAvatarBrand size="sm" />
            </Link>

            <Button
              variant="ghost"
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="mobile-navigation-menu"
              onClick={() => setOpen(true)}
              className="h-9 w-9 min-h-0 rounded-none border-0 bg-transparent p-0 text-white shadow-none hover:bg-transparent hover:text-white/80 [&_svg]:!size-6 [&_svg]:shrink-0"
            >
              <Menu strokeWidth={1.75} aria-hidden="true" />
            </Button>
          </div>

          <div className="relative z-[2] mx-auto hidden w-full max-w-[1200px] items-center justify-center lg:flex">
            <div
              className={cn(
                "flex shrink-0 items-center overflow-hidden",
                brandHidden && "pointer-events-none",
              )}
              style={
                {
                  opacity: "clamp(0, calc(1 - var(--nav-p) * 1.5), 1)",
                  maxWidth: "calc(168px * (1 - var(--nav-p)))",
                  minWidth: "calc(136px * (1 - var(--nav-p)))",
                } as CSSProperties
              }
            >
              <Link
                href="/"
                onClick={() => handleNavSelect("/")}
                tabIndex={brandHidden ? -1 : undefined}
                aria-hidden={brandHidden || undefined}
                aria-label={`Go to home page - ${SITE_NAME}`}
                className="group/brand inline-flex items-center whitespace-nowrap no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
              >
                <NavAvatarBrand size="md" />
              </Link>
            </div>

            <span
              aria-hidden="true"
              style={{ flexGrow: "calc(1 - var(--nav-p))" } as CSSProperties}
            />

            <LayoutGroup id="ios-desktop-nav">
              <ul
                className="relative z-[2] hidden shrink-0 list-none items-center gap-2 lg:flex"
                aria-label="Main navigation menu"
              >
                {navLinks.map((item, index) => (
                  <DesktopNavItem
                    key={item.label}
                    item={item}
                    index={index}
                    active={isActive(item.href)}
                    reducedMotion={reducedMotion}
                    onSelect={handleNavSelect}
                  />
                ))}
              </ul>
            </LayoutGroup>

            <span
              aria-hidden="true"
              style={{ flexGrow: "calc(1 - var(--nav-p))" } as CSSProperties}
            />

            <div
              className="relative z-[2] hidden shrink-0 lg:inline-flex"
              style={{ marginLeft: "calc(var(--nav-p) * 20px)" } as CSSProperties}
            >
              <NavCta
                active={isActive(letsTalkHref)}
                reducedMotion={reducedMotion}
                className="inline-flex whitespace-nowrap px-6"
              />
            </div>
          </div>
        </div>
      </motion.nav>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="right"
          id="mobile-navigation-menu"
          aria-label="Mobile navigation menu"
          overlayClassName="bg-black/78 backdrop-blur-[12px]"
          className="top-0 h-dvh w-[min(88vw,340px)] gap-0 border-0 bg-transparent p-0 shadow-none lg:hidden [&>button]:right-5 [&>button]:top-6 [&>button]:flex [&>button]:h-10 [&>button]:w-10 [&>button]:items-center [&>button]:justify-center [&>button]:rounded-none [&>button]:border-0 [&>button]:bg-transparent [&>button]:p-0 [&>button]:text-white [&>button]:opacity-100 [&>button]:shadow-none [&>button]:hover:bg-transparent [&>button]:hover:text-white/80 [&>button>svg]:h-5 [&>button>svg]:w-5"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>{SITE_NAME} - Navigation Menu</SheetTitle>
          </SheetHeader>

          <div className={cn(navMobileSheetPanelClassName, "flex flex-col p-6 pt-20")}>
            <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-blue-300/70 uppercase">
              Menu
            </p>
            <nav
              role="navigation"
              aria-label="Mobile navigation menu"
              className="flex flex-1 flex-col"
            >
              <ul className="list-none space-y-2" aria-label="Navigation links">
                {navLinks.map((item) => (
                  <MobileNavItem
                    key={item.label}
                    item={item}
                    active={isActive(item.href)}
                    reducedMotion={reducedMotion}
                    onSelect={handleMobileSelect}
                  />
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <NavCta
                  active={isActive(letsTalkHref)}
                  reducedMotion={reducedMotion}
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full justify-center px-4 py-2.5"
                />
              </div>
            </nav>
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
