"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const HERO_BG =
  "https://images.unsplash.com/photo-1580519542036-c47de6196ba5?w=1920&q=85";

const STATS = [
  { value: "500+", label: "Collectibles" },
  { value: "50+", label: "Countries" },
  { value: "100%", label: "Authentic Items" },
];

export default function HomeHero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="hero-section relative overflow-hidden">
      <div
        className="absolute inset-0 hero-bg-pan"
        style={{ backgroundImage: `url("${HERO_BG}")` }}
        role="img"
        aria-label="World banknotes background"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/50" />
      <div className="absolute inset-0 hero-light-sweep pointer-events-none" />

      <div className="absolute top-[18%] right-[8%] w-40 h-40 rounded-full bg-[#FFD700]/10 blur-3xl animate-float-slow pointer-events-none" />
      <div className="absolute bottom-[22%] left-[5%] w-56 h-56 rounded-full bg-[#0081ff]/8 blur-3xl animate-float-delayed pointer-events-none" />

      <div className="relative z-10 w-full pt-20 pb-16 sm:pt-24 sm:pb-12 md:pt-28 md:pb-14 lg:pt-32 lg:pb-16">
        <div className="site-container">
          <div className="max-w-3xl">
            <div
              className={`home-hover-lift inline-flex max-w-full items-center border border-[#FFD700]/50 bg-[#FFD700]/15 backdrop-blur-md rounded-full px-3 py-1.5 sm:px-4 sm:py-2 mb-5 sm:mb-6 transition-all duration-700 cursor-default ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
              }`}
            >
              <span className="text-[#FFD700] text-xs sm:text-sm font-semibold tracking-wide text-center">
                Trusted by Collectors Worldwide
              </span>
            </div>

            <h1
              className={`text-[1.75rem] leading-[1.12] sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white sm:leading-[1.08] tracking-tight transition-all duration-700 delay-100 ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              Discover Rare{" "}
              <span className="hero-text-shimmer bg-gradient-to-r from-[#FFD700] via-[#fff5b3] to-[#ffb503] bg-clip-text text-transparent">
                Banknotes &amp; Coins
              </span>{" "}
              From Around the World
            </h1>

            <p
              className={`mt-6 text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed max-w-2xl transition-all duration-700 delay-200 ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              Authentic world banknotes, ancient coins, and premium collectibles.
              Carefully curated, securely packaged, and shipped worldwide.
            </p>

            <div
              className={`mt-6 sm:mt-8 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 transition-all duration-700 delay-300 ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <Link
                href="/banknotes"
                className="hero-btn-glow home-hover-lift group inline-flex items-center justify-center gap-2 bg-[#FFD700] hover:bg-[#ffe833] text-black font-bold px-6 sm:px-8 py-3 sm:py-3.5 rounded-lg transition-all duration-300 hover:scale-105 shadow-xl shadow-[#FFD700]/30 w-full sm:w-auto"
              >
                Shop Banknotes
                <svg
                  className="w-5 h-5 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/new-arrivals"
                className="home-hover-lift group inline-flex items-center justify-center gap-2 border-2 border-white/50 hover:border-[#FFD700] hover:bg-[#FFD700]/10 text-white font-semibold px-6 sm:px-8 py-3 sm:py-3.5 rounded-lg transition-all duration-300 hover:scale-105 backdrop-blur-sm w-full sm:w-auto"
              >
                New Arrivals
              </Link>
            </div>
          </div>

          <div
            className={`mt-8 sm:mt-10 md:mt-14 mx-auto grid grid-cols-3 gap-2 sm:gap-3 md:gap-6 max-w-3xl w-full transition-all duration-700 delay-500 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="hero-stat-card home-hover-lift group cursor-default bg-white/8 backdrop-blur-lg border border-white/15 rounded-xl sm:rounded-2xl px-1.5 py-3.5 sm:px-3 sm:py-5 md:px-6 md:py-6 text-center"
                style={{ animationDelay: `${600 + i * 120}ms` }}
              >
                <p className="text-lg sm:text-2xl md:text-3xl font-bold text-[#FFD700] transition-transform duration-300 group-hover:scale-110">
                  {stat.value}
                </p>
                <p className="text-[9px] leading-tight sm:text-xs md:text-sm text-gray-300 mt-1 group-hover:text-white transition-colors duration-300">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
