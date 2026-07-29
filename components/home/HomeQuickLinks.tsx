"use client";

import Link from "next/link";
import { HOME_SIDEBAR_CATEGORIES } from "@/lib/categories";
import AnimateIn from "./AnimateIn";

export default function HomeQuickLinks() {
  return (
    <section className="py-7 bg-black border-y border-white/5">
      <div className="site-container">
        <AnimateIn>
          <p className="text-center text-gray-500 text-sm uppercase tracking-widest mb-4">
            Popular Categories
          </p>
          <div className="-mx-[var(--site-padding)] px-[var(--site-padding)] flex gap-2 overflow-x-auto scrollbar-none sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:gap-3 pb-1">
            {HOME_SIDEBAR_CATEGORIES.map((cat, i) => (
              <Link
                key={cat.slug}
                href={cat.href}
                className="home-pill-hover shrink-0 inline-flex min-h-10 items-center px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full border border-white/15 text-gray-300 text-xs sm:text-sm cursor-pointer"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
