import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { BlogPost } from "@/lib/blog-types";

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-black/50 backdrop-blur-sm transition-all duration-300 hover:border-[#FFD700]/40 hover:shadow-lg hover:shadow-[#FFD700]/5">
      <Link href={`/blog/${post.slug}`} className="block shrink-0">
        <div className="relative aspect-[16/10] overflow-hidden bg-white/5">
          {post.image ? (
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#1a2744] to-black px-6 text-center">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FFD700]/80">
                JB Antique Blog
              </span>
            </div>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-[#FFD700]/80">
          {formatDate(post.createdAt)}
        </p>
        <Link href={`/blog/${post.slug}`} className="mt-2 block flex-1">
          <h2 className="text-lg font-bold leading-snug text-white transition-colors group-hover:text-[#FFD700]">
            {post.title}
          </h2>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/70">{post.excerpt}</p>
        </Link>
        <Link
          href={`/blog/${post.slug}`}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#FFD700] transition-colors hover:text-white"
        >
          Read More
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
