import { ArrowRight, Calendar, Clock } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { contentCardClassName } from "@/components/site/site-styles"
import { blogPostPath } from "@/lib/blog/config"
import type { BlogPostSummary } from "@/lib/blog/types"
import { formatBlogDate } from "@/lib/blog/utils"
import { cn } from "@/lib/utils"

type BlogCardProps = {
  post: BlogPostSummary
  priority?: boolean
}

export function BlogCard({ post, priority = false }: BlogCardProps) {
  const href = blogPostPath(post.slug)

  return (
    <article
      className={cn(
        contentCardClassName,
        "group flex h-full flex-col overflow-hidden rounded-xl",
      )}
    >
      <Link
        href={href}
        className="relative block aspect-[16/10] overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950/80 to-violet-950/60"
        tabIndex={-1}
        aria-hidden={!post.coverImage}
      >
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 384px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            priority={priority}
          />
        ) : null}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020106]/80 via-transparent to-transparent opacity-80"
          aria-hidden="true"
        />
        {post.tags.length > 0 ? (
          <ul className="absolute top-3 left-3 z-[2] flex list-none flex-wrap gap-2" aria-label="Tags">
            {post.tags.slice(0, 2).map((tag) => (
              <li key={tag}>
                <span className="relative isolate inline-flex rounded-full border-0 glass-rim glass-rim-tag bg-blue-600/75 px-2.5 py-0.5 text-[0.65rem] font-semibold text-white backdrop-blur-md">
                  {tag}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="size-3.5" aria-hidden="true" />
            <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time>
          </span>
          {post.readTime ? (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5" aria-hidden="true" />
              {post.readTime}
            </span>
          ) : null}
        </div>

        <h3 className="text-lg leading-snug font-bold text-white transition-colors group-hover:text-violet-200 sm:text-xl">
          <Link href={href} className="no-underline">
            {post.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-400">
          {post.excerpt}
        </p>

        <Link
          href={href}
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 no-underline transition-colors hover:text-white"
        >
          Read article
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  )
}
