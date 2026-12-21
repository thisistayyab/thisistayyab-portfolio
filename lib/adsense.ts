const VALID_PUBLISHER_PATTERN = /^(?:ca-)?pub-\d{10,20}$/

/** Read AdSense publisher ID from build-time or runtime server env vars. */
export function getAdSenseClientId(): string {
  const raw =
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim() ||
    process.env["NEXT_PUBLIC_ADSENSE_CLIENT"]?.trim() ||
    process.env["ADSENSE_CLIENT_ID"]?.trim() ||
    ""

  if (!VALID_PUBLISHER_PATTERN.test(raw)) return ""
  return raw.startsWith("ca-") ? raw : `ca-${raw}`
}

/** Bare publisher ID (`pub-...`) used by ads.txt and Funding Choices. */
export function getAdSensePublisherId(): string {
  return getAdSenseClientId().replace(/^ca-/, "")
}

export function isAdSenseEnabled(): boolean {
  return getAdSenseClientId().length > 0
}
