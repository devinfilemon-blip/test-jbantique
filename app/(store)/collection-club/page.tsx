import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import SiteContainer from "@/components/SiteContainer";
import { formatPrice } from "@/lib/format";
import { getWhatsAppUrl } from "@/lib/site";

export const metadata = {
  title: "Collection Club | JB Antique",
  description:
    "Join Collection Club by JB Antique — an exclusive membership for coin collectors, currency enthusiasts, and history lovers across India.",
};

const BENEFITS = [
  "Access to exclusive coins, banknotes, and collectibles",
  "Early access to newly listed collections",
  "Special member-only offers and discounts",
  "Educational articles and collecting guides",
  "Coin and currency valuation insights",
  "Expert support from the JB Antique team",
  "Opportunities to connect with collectors across India",
  "Trusted buying experience with secure packaging and delivery",
];

const MEMBERSHIP_PRICE = 99;

export default function CollectionClubPage() {
  const joinUrl = getWhatsAppUrl(
    "Hello JB Antique, I would like to join Collection Club for ₹99. Please share the next steps."
  );

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Collection Club" },
        ]}
      />

      <div className="banknote-section-bg min-h-[60vh]">
        <SiteContainer className="py-8 sm:py-10 md:py-14">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#FFD700]">
              By JB Antique
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-wide text-white sm:text-4xl md:text-5xl">
              Collection Club
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/75 sm:text-lg">
              Welcome to Collection Club
            </p>
            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#FFD700]" />
          </div>

          <div className="mx-auto mt-8 max-w-3xl space-y-8 sm:mt-10">
            <section className="rounded-xl border border-white/10 bg-black/50 p-5 backdrop-blur-sm sm:p-8">
              <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                Collection Club is an exclusive membership community by JB Antique, created for
                coin collectors, currency enthusiasts, and history lovers. Our mission is to bring
                together collectors from across India on a trusted platform where they can learn,
                grow, and expand their collections with confidence.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                Whether you are a beginner or an experienced collector, Collection Club offers
                valuable resources, exclusive opportunities, and a supportive community to help you
                build a meaningful collection.
              </p>
            </section>

            <section className="rounded-xl border border-white/10 bg-black/50 p-5 backdrop-blur-sm sm:p-8">
              <h2 className="text-xl font-bold text-white sm:text-2xl">Membership Benefits</h2>
              <ul className="mt-5 space-y-3">
                {BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex gap-3 text-sm text-white/80 sm:text-base">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFD700]" aria-hidden />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="grid gap-4 sm:grid-cols-2">
              <section className="rounded-xl border border-white/10 bg-black/50 p-5 backdrop-blur-sm sm:p-6">
                <h2 className="text-lg font-bold text-[#FFD700]">Our Vision</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  To build India&apos;s most trusted community for coin and currency collectors by
                  preserving history, promoting knowledge, and making rare collectibles accessible
                  to everyone.
                </p>
              </section>
              <section className="rounded-xl border border-white/10 bg-black/50 p-5 backdrop-blur-sm sm:p-6">
                <h2 className="text-lg font-bold text-[#FFD700]">Our Mission</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  To inspire collectors through authentic collectibles, educational resources,
                  expert guidance, and a strong collector network that celebrates the rich heritage
                  of coins and banknotes.
                </p>
              </section>
            </div>

            <section className="rounded-xl border border-white/10 bg-black/50 p-5 backdrop-blur-sm sm:p-8">
              <h2 className="text-xl font-bold text-white sm:text-2xl">Why Join Collection Club?</h2>
              <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                At Collection Club, collecting is more than a hobby—it&apos;s a journey through
                history. We are committed to helping every member discover rare treasures, expand
                their knowledge, and become part of a passionate community of collectors.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                Join Collection Club today and become a part of India&apos;s growing community of
                collectors.
              </p>
            </section>

            <section className="rounded-xl border border-[#FFD700]/30 bg-gradient-to-b from-[#FFD700]/10 to-black/50 p-6 text-center backdrop-blur-sm sm:p-8">
              <p className="text-sm font-medium uppercase tracking-wide text-[#FFD700]">
                Membership
              </p>
              <p className="mt-2 text-4xl font-bold text-white sm:text-5xl">
                {formatPrice(MEMBERSHIP_PRICE)}
              </p>
              <p className="mt-2 text-sm text-white/65">One-time membership fee</p>
              <Link
                href={joinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-md bg-[#FFD700] px-8 text-sm font-semibold uppercase tracking-wide text-black transition-colors hover:bg-[#ffe000]"
              >
                Join Collection Club
              </Link>
            </section>
          </div>
        </SiteContainer>
      </div>
    </>
  );
}
