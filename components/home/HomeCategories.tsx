import Image from "next/image";
import Link from "next/link";
import { SHOP_CATEGORIES } from "@/lib/categories";
import AnimateIn from "./AnimateIn";

const CATEGORY_IMAGES: Record<string, string> = {
  "world-banknotes": "/categories/world-banknotes.jpg",
  "world-coins": "/categories/worldcoins.png",
  "indian-coins": "/categories/indiancoins.jfif",
  "british-indian-coins": "/categories/britishindiancoins.jfif",
  "polymer-banknotes": "/categories/polymer-banknotes.jpg",
  "rare-coins": "/categories/rarecoins.jfif",
  sets: "/categories/sets.jpg",
  bundles: "/categories/bundles.png",
  "indian-banknotes": "/categories/indianbanknotes.jpg",
  "fancy-banknotes": "/categories/fancybanknotes.jpg",
  accessories: "/categories/accessories.jpg",
};

const CATEGORY_DESC: Record<string, string> = {
  "world-banknotes": "International banknotes from countries worldwide",
  "world-coins": "Global coin collections and single issues",
  "indian-coins": "Republic and historical Indian coinage",
  "british-indian-coins": "Pre-1947 British India coin collections",
  "polymer-banknotes": "Modern polymer and plastic banknotes",
  "rare-coins": "Scarce, ancient, and premium coin finds",
  sets: "UNC sets, proof sets, and curated coin sets",
  bundles: "Multi-note bundles and bulk banknote lots",
  "indian-banknotes": "Republic and historical Indian banknotes",
  "fancy-banknotes": "Fancy numbers, star notes, and special serials",
  accessories: "Albums, holders, magnifiers, and display frames",
};

const CATEGORY_ACCENT: Record<string, string> = {
  "world-banknotes": "from-emerald-900/40",
  "world-coins": "from-amber-900/50",
  "indian-coins": "from-orange-900/45",
  "british-indian-coins": "from-stone-900/50",
  "polymer-banknotes": "from-cyan-900/40",
  "rare-coins": "from-yellow-900/50",
  sets: "from-violet-900/45",
  bundles: "from-teal-900/40",
  "indian-banknotes": "from-green-900/45",
  "fancy-banknotes": "from-rose-900/40",
  accessories: "from-slate-900/50",
};

export default function HomeCategories() {
  return (
    <section className="pt-28 pb-10 sm:pt-14 md:pt-16 md:pb-12 bg-[#0a0a0a]">
      <div className="site-container">
        <AnimateIn className="text-center mb-7">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white px-2">
            Browse Our <span className="text-[#FFD700]">Collections</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">
            Explore curated categories of rare and beautiful collectibles
          </p>
          <div className="w-16 h-1 bg-[#FFD700] mx-auto mt-4 rounded-full" />
        </AnimateIn>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {SHOP_CATEGORIES.map((cat, i) => (
            <AnimateIn key={cat.slug} delay={i * 80}>
              <Link
                href={cat.href}
                className="group home-hover-lift relative overflow-hidden rounded-2xl aspect-[4/3] block shadow-2xl shadow-black/40 cursor-pointer bg-[#111]"
              >
                <Image
                  src={CATEGORY_IMAGES[cat.slug]}
                  alt={cat.label}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />

                <div
                  className={`absolute inset-0 bg-gradient-to-br ${CATEGORY_ACCENT[cat.slug]} via-black/20 to-black/10 transition-opacity duration-500 group-hover:opacity-90`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />
                <div className="absolute inset-0 bg-[#FFD700]/0 group-hover:bg-[#FFD700]/5 transition-colors duration-500" />
                <div className="absolute inset-0 border-2 border-white/10 group-hover:border-[#FFD700]/60 rounded-2xl transition-colors duration-300" />

                <div className="absolute bottom-0 left-0 right-0 p-2.5 sm:p-4 md:p-5 sm:translate-y-1 sm:group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xs sm:text-base md:text-lg font-bold text-white group-hover:text-[#FFD700] transition-colors drop-shadow-sm leading-tight line-clamp-2">
                    {cat.label}
                  </h3>
                  <p className="hidden sm:block text-gray-300/90 text-xs md:text-sm mt-1 line-clamp-2 group-hover:text-gray-200 transition-colors">
                    {CATEGORY_DESC[cat.slug]}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[#FFD700] text-xs sm:text-sm font-semibold mt-1.5 sm:mt-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300">
                    Explore
                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
