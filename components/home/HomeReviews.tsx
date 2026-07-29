"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { Review } from "@/lib/reviews";
import AnimateIn from "./AnimateIn";

export default function HomeReviews({ reviews }: { reviews: Review[] }) {
  const [active, setActive] = useState(0);
  const total = reviews.length;

  const goTo = useCallback(
    (index: number) => {
      setActive((index + total) % total);
    },
    [total]
  );

  useEffect(() => {
    if (total <= 1) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [total]);

  if (total === 0) return null;

  return (
    <section className="relative py-8 sm:py-12 md:py-16 bg-[#0a0a0a] overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FFD700]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="site-container relative z-10">
        <AnimateIn className="text-center mb-6 md:mb-8">
          <span className="inline-block text-[#FFD700] text-xs font-bold uppercase tracking-[0.25em] mb-3">
            Real Messages
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white px-2">
            Customer{" "}
            <span className="bg-gradient-to-r from-[#FFD700] via-[#fff5b3] to-[#ffb503] bg-clip-text text-transparent">
              Reviews
            </span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-lg mx-auto text-sm md:text-base">
            Screenshots from WhatsApp and messages shared by our happy collectors
          </p>
          <div className="flex items-center justify-center gap-2 mt-5">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#FFD700]" />
            <div className="w-2 h-2 rounded-full bg-[#FFD700]" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#FFD700]" />
          </div>
        </AnimateIn>

        <AnimateIn delay={150}>
          <div className="relative max-w-5xl mx-auto px-4 sm:px-10 md:px-14">
            <div className="review-carousel-track relative flex items-center justify-center min-h-[480px] sm:min-h-[560px] md:min-h-[620px]">
              {reviews.map((review, i) => {
                const offset = i - active;
                const isActive = i === active;

                return (
                  <div
                    key={review.id}
                    className={`review-screenshot-slide absolute transition-all duration-500 ease-out ${
                      isActive
                        ? "z-20 opacity-100 scale-100 translate-x-0"
                        : offset === -1 || (active === 0 && i === total - 1)
                          ? "hidden sm:block z-10 opacity-40 scale-[0.82] -translate-x-[55%] sm:-translate-x-[62%] pointer-events-none"
                          : offset === 1 || (active === total - 1 && i === 0)
                            ? "hidden sm:block z-10 opacity-40 scale-[0.82] translate-x-[55%] sm:translate-x-[62%] pointer-events-none"
                            : "z-0 opacity-0 scale-75 pointer-events-none"
                    }`}
                    aria-hidden={!isActive}
                  >
                    <div className="review-phone-frame mx-auto w-[200px] sm:w-[260px] md:w-[280px]">
                      <div className="rounded-[2rem] border-[3px] border-[#2a2a2a] bg-[#111] p-2 shadow-2xl shadow-black/60 ring-1 ring-white/10">
                        <div className="rounded-[1.4rem] overflow-hidden bg-[#0b141a] aspect-[9/19.5] relative">
                          <div className="absolute top-0 inset-x-0 h-6 bg-black/40 z-10 flex items-center justify-center pointer-events-none">
                            <div className="w-16 h-1 rounded-full bg-black/60" />
                          </div>
                          <Image
                            src={review.src}
                            alt={review.alt}
                            fill
                            className="object-cover object-top"
                            sizes="280px"
                            priority={i === 0}
                          />
                        </div>
                      </div>
                      <p className="text-center text-[#25d366] text-xs font-semibold mt-5 mb-1 sm:mt-4 flex items-center justify-center gap-1.5">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        Message Review
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => goTo(active - 1)}
              aria-label="Previous review screenshot"
              className="absolute left-1 sm:left-0 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-black/80 border border-white/20 text-white hover:border-[#FFD700] hover:text-[#FFD700] transition-colors flex items-center justify-center"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => goTo(active + 1)}
              aria-label="Next review screenshot"
              className="absolute right-1 sm:right-0 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-black/80 border border-white/20 text-white hover:border-[#FFD700] hover:text-[#FFD700] transition-colors flex items-center justify-center"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <div className="flex justify-center gap-2 mt-10 sm:mt-8">
              {reviews.map((review, i) => (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Go to review screenshot ${i + 1}`}
                  className={`review-carousel-dot h-2 rounded-full transition-all duration-300 ${
                    i === active ? "w-8 bg-[#25d366]" : "w-2 bg-white/30 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>

            <div className="hidden sm:flex justify-center gap-3 mt-6 flex-wrap">
              {reviews.map((review, i) => (
                <button
                  key={`thumb-${review.id}`}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Preview review ${i + 1}`}
                  className={`relative w-12 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                    i === active
                      ? "border-[#25d366] ring-2 ring-[#25d366]/30 scale-105"
                      : "border-white/20 opacity-60 hover:opacity-100 hover:border-white/40"
                  }`}
                >
                  <Image src={review.src} alt="" fill className="object-cover object-top" sizes="48px" />
                </button>
              ))}
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
