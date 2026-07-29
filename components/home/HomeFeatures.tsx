import AnimateIn from "./AnimateIn";

const FEATURES = [
  {
    num: "01",
    title: "100% Authentic",
    desc: "Every item inspected for authenticity before listing",
    accent: "#FFD700",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Worldwide Shipping",
    desc: "Secure packaging and delivery to collectors globally",
    accent: "#0081ff",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Best Value Deals",
    desc: "Premium collectibles at competitive prices worldwide",
    accent: "#FFD700",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Collector Trusted",
    desc: "Serving passionate collectors since day one",
    accent: "#ffb503",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
  },
];

export default function HomeFeatures() {
  return (
    <section className="features-section relative py-8 sm:py-12 md:py-16 overflow-hidden">
      <div className="absolute inset-0 features-section-bg pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#FFD700]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="site-container relative z-10">
        <AnimateIn className="text-center mb-8 md:mb-10">
          <span className="inline-block text-[#FFD700] text-xs font-bold uppercase tracking-[0.25em] mb-3">
            Our Promise
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white px-2">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-[#FFD700] via-[#fff5b3] to-[#ffb503] bg-clip-text text-transparent">
              JB Antique
            </span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-lg mx-auto text-sm md:text-base">
            Built for collectors who demand authenticity, quality, and trust
          </p>
          <div className="flex items-center justify-center gap-2 mt-5">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#FFD700]" />
            <div className="w-2 h-2 rounded-full bg-[#FFD700]" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#FFD700]" />
          </div>
        </AnimateIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {FEATURES.map((f, i) => (
            <AnimateIn key={f.title} delay={i * 120}>
              <div className="feature-card group relative h-full rounded-2xl p-6 md:p-7 cursor-default overflow-hidden">
                <div className="feature-card-glow absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <span className="feature-card-num absolute top-5 right-5 text-4xl font-black text-white/[0.04] group-hover:text-[#FFD700]/10 transition-colors duration-500 select-none">
                  {f.num}
                </span>

                <div
                  className="feature-card-icon relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{ color: f.accent }}
                >
                  {f.icon}
                </div>

                <h3 className="relative z-10 text-white font-bold text-lg md:text-xl mb-2 group-hover:text-[#FFD700] transition-colors duration-300">
                  {f.title}
                </h3>
                <p className="relative z-10 text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {f.desc}
                </p>

                <div className="feature-card-bar absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#FFD700] to-[#ffb503] rounded-b-2xl" />
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
