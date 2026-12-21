import type { Metadata } from "next"

import { PortfolioMotionLayout } from "@/components/motion/portfolio-motion-layout"
import { DEFAULT_ROBOTS_METADATA } from "@/lib/site-metadata"

export const metadata: Metadata = {
  robots: DEFAULT_ROBOTS_METADATA,
}

export default function PortfolioLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <PortfolioMotionLayout>{children}</PortfolioMotionLayout>
}
