import { MessageSquareQuote, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { experienceCardClassName, statIconClassName } from "@/components/site/site-styles"
import { cn } from "@/lib/utils"

export type HomeTestimonial = {
  name: string
  role: string
  quote: string
  rating?: number
  image?: string
  via?: string
  viaUrl?: string
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "size-4",
            i < rating
              ? "fill-amber-400 text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.4)]"
              : "fill-transparent text-white/15",
          )}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

function ClientAvatar({
  name,
  role,
  image,
}: {
  name: string
  role: string
  image?: string
}) {
  if (image) {
    return (
      <div className="relative size-20 shrink-0 overflow-hidden rounded-full ring-2 ring-violet-400/30 shadow-[0_0_24px_rgba(139,92,246,0.22)] sm:size-24">
        <Image
          src={image}
          alt={`${name}, ${role}`}
          width={96}
          height={96}
          className="size-full object-cover"
        />
      </div>
    )
  }

  return (
    <div
      className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[rgba(12,18,44,0.92)] text-slate-400 ring-2 ring-violet-400/30 shadow-[0_0_24px_rgba(139,92,246,0.22)] sm:size-24"
      role="img"
      aria-label={`${name} profile avatar`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-full text-slate-400/85"
        aria-hidden="true"
      >
        <circle cx="12" cy="9" r="4.25" />
        <path d="M3.5 23.5c0-4.4 3.8-7.5 8.5-7.5s8.5 3.1 8.5 7.5V26h-17v-2.5z" />
      </svg>
    </div>
  )
}

export function TestimonialCard({ item }: { item: HomeTestimonial }) {
  const rating = item.rating ?? 5

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(260px,300px)] lg:gap-8">
      <div
        className={cn(
          experienceCardClassName("blue"),
          "flex min-h-[260px] flex-col p-6 sm:p-8",
        )}
      >
        <span className={cn(statIconClassName("blue"), "size-11 rounded-xl")} aria-hidden="true">
          <MessageSquareQuote className="size-5" strokeWidth={1.75} />
        </span>
        <figure className="mt-4 flex flex-1 flex-col">
          <blockquote className="flex-1">
            <p className="text-[clamp(1.05rem,2.8vw,1.3rem)] leading-[1.65] font-medium text-slate-100">
              {item.quote}
            </p>
          </blockquote>
          <figcaption className="sr-only">
            {item.name}, {item.role}
          </figcaption>
        </figure>
      </div>

      <div
        className={cn(
          experienceCardClassName("violet"),
          "flex flex-col items-center justify-center p-6 text-center sm:p-7",
        )}
      >
        <ClientAvatar name={item.name} role={item.role} image={item.image} />
        <p className="mt-5 text-lg font-semibold text-white">{item.name}</p>
        <p className="mt-1 text-sm text-slate-400">{item.role}</p>
        <div className="mt-4">
          <StarRating rating={rating} />
        </div>
        {item.via && (
          <p className="mt-5 text-sm text-slate-500">
            Review on{" "}
            {item.viaUrl ? (
              <Link
                href={item.viaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-violet-300/90 no-underline transition-colors hover:text-violet-200"
              >
                {item.via}
              </Link>
            ) : (
              <span className="font-medium text-slate-400">{item.via}</span>
            )}
          </p>
        )}
      </div>
    </div>
  )
}
