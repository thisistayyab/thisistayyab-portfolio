import { createElement, type ComponentType, type ReactElement } from "react"

import { BLOG_POSTS } from "@/lib/blog/posts"

import { AdaTitleIiWebAccessibilityDeadline2027Body } from "./ada-title-ii-web-accessibility-deadline-2027"
import { AiOverviewsCutClicksWhatSmallSitesShouldPublishInsteadBody } from "./ai-overviews-cut-clicks-what-small-sites-should-publish-instead"
import { AutomatedAccessibilityTestingAxeCorePlaywrightBody } from "./automated-accessibility-testing-axe-core-playwright"
import { CompetitiveProgrammingLeetcodeJourney2027Body } from "./competitive-programming-leetcode-journey-2027"
import { CoreWebVitalsOptimizationNextjsGuideBody } from "./core-web-vitals-optimization-nextjs-guide"
import { ExpoSqliteMigrationsTestingNodeSqliteBody } from "./expo-sqlite-migrations-testing-node-sqlite"
import { HowIBuiltTillqorinPosCommerceOsBody } from "./how-i-built-tillqorin-pos-commerce-os"
import { WebrtcPeerToPeerFileTransferTutorialBody } from "./webrtc-peer-to-peer-file-transfer-tutorial"

/**
 * Article bodies, one component per post. Every entry in `BLOG_POSTS` needs a
 * body: the check below fails the build instead of shipping an empty article.
 */
const BLOG_POST_BODIES: Record<string, ComponentType> = {
  "ada-title-ii-web-accessibility-deadline-2027": AdaTitleIiWebAccessibilityDeadline2027Body,
  "ai-overviews-cut-clicks-what-small-sites-should-publish-instead": AiOverviewsCutClicksWhatSmallSitesShouldPublishInsteadBody,
  "automated-accessibility-testing-axe-core-playwright": AutomatedAccessibilityTestingAxeCorePlaywrightBody,
  "competitive-programming-leetcode-journey-2027": CompetitiveProgrammingLeetcodeJourney2027Body,
  "core-web-vitals-optimization-nextjs-guide": CoreWebVitalsOptimizationNextjsGuideBody,
  "expo-sqlite-migrations-testing-node-sqlite": ExpoSqliteMigrationsTestingNodeSqliteBody,
  "how-i-built-tillqorin-pos-commerce-os": HowIBuiltTillqorinPosCommerceOsBody,
  "webrtc-peer-to-peer-file-transfer-tutorial": WebrtcPeerToPeerFileTransferTutorialBody,
}

const missing = BLOG_POSTS.filter((post) => !BLOG_POST_BODIES[post.slug]).map((post) => post.slug)

if (missing.length > 0) {
  throw new Error(`Missing article body for: ${missing.join(", ")}`)
}

/** Returns an element rather than a component so the route never creates a component during render. */
export function renderBlogPostBody(slug: string): ReactElement | null {
  const Body = BLOG_POST_BODIES[slug]

  return Body ? createElement(Body) : null
}
