"use client"

import { LayoutGroup, motion, useReducedMotion } from "framer-motion"
import { Menu } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useCallback, useEffect, useState } from "react"

import {
  IOS_ACTIVE_PILL_SPRING,
  IOS_TAP_SPRING,
  IosGlassRim,
  IosSpecularPulseLayer,
  useIosTapPulse,
} from "@/components/site/ios-glass"
import { NavOrb } from "@/components/site/nav-orb"
import {
  navCapsuleClassName,
  navMobileBrandClassName,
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
  type NavItem,
  navItems,
  SITE_NAME,
} from "@/lib/site"
import { cn } from "@/lib/utils"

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
          "relative isolate inline-flex shrink-0 items-center justify-center rounded-full leading-none no-underline transition-all duration-300",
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
  const reducedMotion = useReducedMotion()
  const { isActive, handleNavSelect } = useActiveNav()

  const handleMobileSelect = useCallback(
    (href: string) => {
      handleNavSelect(href)
      setOpen(false)
    },
    [handleNavSelect],
  )

  return (
    <>
      <nav
        className="pointer-events-none fixed top-5 right-0 left-0 z-[1100] flex justify-center px-5 sm:px-6 lg:px-4"
        role="navigation"
        aria-label="Main navigation"
        itemScope
        itemType="https://schema.org/SiteNavigationElement"
      >
        <div
          className={cn(
            navCapsuleClassName,
            "pointer-events-auto flex w-full max-w-[min(100%,1200px)] min-w-0 items-center px-5 py-2.5 sm:px-4 lg:w-auto lg:justify-center lg:gap-2 lg:py-2.5 lg:pl-[1.375rem] lg:pr-[1.625rem]",
          )}
        >
          <IosGlassRim variant="capsule" className="z-[1]" />

          <div className="relative z-[2] flex w-full items-center justify-between gap-4 px-1 lg:hidden">
            <Link
              href="/"
              onClick={() => handleNavSelect("/")}
              className={cn(
                navMobileBrandClassName,
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
              )}
              aria-label={`Go to home page - ${SITE_NAME}`}
            >
              {SITE_NAME}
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

          <LayoutGroup id="ios-desktop-nav">
            <ul
              className="relative z-[2] hidden list-none items-center gap-2 lg:flex"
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

          <NavCta
            active={isActive(letsTalkHref)}
            reducedMotion={reducedMotion}
            className="relative z-[2] hidden lg:ml-6 lg:inline-flex lg:px-7"
          />
        </div>
      </nav>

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
