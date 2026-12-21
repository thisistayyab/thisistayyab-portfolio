import type { Metadata } from "next"
import Script from "next/script"

import { PortfolioMotionLayout } from "@/components/motion/portfolio-motion-layout"
import { getAdSenseClientId, isAdSenseEnabled } from "@/lib/adsense"
import { DEFAULT_ROBOTS_METADATA } from "@/lib/site-metadata"

export const metadata: Metadata = {
  robots: DEFAULT_ROBOTS_METADATA,
}

export default function BlogLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <PortfolioMotionLayout>
      {children}
      {isAdSenseEnabled() ? (
        <Script
          id="google-adsense"
          strategy="afterInteractive"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${getAdSenseClientId()}`}
          crossOrigin="anonymous"
        />
      ) : null}
    </PortfolioMotionLayout>
  )
}
