import { NextResponse } from "next/server"

import { getAdSensePublisherId, isAdSenseEnabled } from "@/lib/adsense"

export const dynamic = "force-dynamic"

export function GET() {
  if (!isAdSenseEnabled()) {
    return new NextResponse("ads.txt is not configured.\n", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    })
  }

  return new NextResponse(
    `google.com, ${getAdSensePublisherId()}, DIRECT, f08c47fec0942fa0\n`,
    {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
      },
    },
  )
}
