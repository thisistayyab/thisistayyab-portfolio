import { GoogleAnalytics } from "@next/third-parties/google"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import Script from "next/script"

import { GlobalBackground } from "@/components/site/global-background"
import { getAdSenseClientId, getAdSensePublisherId, isAdSenseEnabled } from "@/lib/adsense"
import { GA_MEASUREMENT_ID, isGoogleAnalyticsEnabled } from "@/lib/google-analytics"
import { buildWebmasterVerificationMetadata } from "@/lib/webmaster-verification"
import {
  FEATURED_OG_ALT,
  FEATURED_OG_DIMENSIONS,
  featuredOgImageUrl,
  homeMetadata,
  SITE_BRAND,
  SITE_URL,
} from "@/lib/site"

import "./globals.css"

export const viewport: Viewport = {
  themeColor: "#020106",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
}

const outfit = localFont({
  src: "./fonts/outfit-latin.woff2",
  variable: "--font-outfit",
  weight: "100 900",
  display: "swap",
})

const bricolage = localFont({
  src: "./fonts/bricolage-grotesque-latin.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_BRAND,
  title: {
    default: homeMetadata.title,
    template: "%s | Tayyab",
  },
  description: homeMetadata.description,
  category: "technology",
  alternates: {
    types: {
      "application/rss+xml": `${SITE_URL}/feed.xml`,
    },
  },
  authors: [{ name: "Tayyab Aslam", url: `${SITE_URL}/about` }],
  creator: "Tayyab Aslam",
  publisher: "Tayyab Aslam",
  ...(isAdSenseEnabled()
    ? {
        other: {
          "google-adsense-account": getAdSenseClientId(),
        },
      }
    : {}),
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_BRAND,
    url: `${SITE_URL}/`,
    title: homeMetadata.title,
    description: homeMetadata.description,
    images: [
      {
        url: featuredOgImageUrl(),
        width: FEATURED_OG_DIMENSIONS.width,
        height: FEATURED_OG_DIMENSIONS.height,
        alt: FEATURED_OG_ALT,
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeMetadata.title,
    description: homeMetadata.description,
    images: [featuredOgImageUrl()],
  },
  verification: buildWebmasterVerificationMetadata(),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${bricolage.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="relative min-h-full bg-background font-sans text-foreground"
        suppressHydrationWarning
      >
        <Script id="google-consent-default" strategy="beforeInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500,region:['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IS','IE','IT','LV','LI','LT','LU','MT','NL','NO','PL','PT','RO','SK','SI','ES','SE','GB','CH']});`}
        </Script>
        {isAdSenseEnabled() ? (
          <>
            <Script
              id="google-funding-choices"
              strategy="beforeInteractive"
              src={`https://fundingchoicesmessages.google.com/i/${getAdSensePublisherId()}?ers=1`}
            />
            <Script id="google-fc-present" strategy="beforeInteractive">
              {`(function(){function signalGooglefcPresent(){if(!window.frames['googlefcPresent']){if(document.body){var iframe=document.createElement('iframe');iframe.style.cssText='width:0;height:0;border:none;z-index:-1000;left:-1000px;top:-1000px;';iframe.style.display='none';iframe.name='googlefcPresent';document.body.appendChild(iframe);}else{setTimeout(signalGooglefcPresent,0);}}}signalGooglefcPresent();})();`}
            </Script>
          </>
        ) : null}
        <GlobalBackground />
        {children}
        <Analytics />
        <SpeedInsights />
        {isGoogleAnalyticsEnabled() ? <GoogleAnalytics gaId={GA_MEASUREMENT_ID} /> : null}
      </body>
    </html>
  )
}
