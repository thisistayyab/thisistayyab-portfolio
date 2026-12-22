"use client"

const noop = () => {}

export function FundingChoicesScript({ publisherId }: { publisherId: string }) {
  return (
    <script
      async
      src={`https://fundingchoicesmessages.google.com/i/${publisherId}?ers=1`}
      onLoad={noop}
    />
  )
}

export function AdSenseArticleScript({ clientId }: { clientId: string }) {
  return (
    <script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${clientId}`}
      crossOrigin="anonymous"
      onLoad={noop}
    />
  )
}
