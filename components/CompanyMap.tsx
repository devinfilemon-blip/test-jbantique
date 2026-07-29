import { COMPANY, getCompanyAddressShort, getMapEmbedUrl } from "@/lib/company";

type CompanyMapVariant = "default" | "footer";

const variantStyles: Record<
  CompanyMapVariant,
  { wrapper: string; aspect: string; showHeader: boolean }
> = {
  default: {
    wrapper: "company-map",
    aspect: "aspect-[16/10] sm:aspect-[16/9]",
    showHeader: true,
  },
  footer: {
    wrapper: "company-map company-map--footer",
    aspect: "aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/8]",
    showHeader: true,
  },
};

export default function CompanyMap({
  className = "",
  variant = "default",
}: {
  className?: string;
  variant?: CompanyMapVariant;
}) {
  const styles = variantStyles[variant];

  return (
    <div className={`${styles.wrapper} w-full overflow-hidden rounded-lg border border-white/10 bg-[#0a0a0a] ${className}`}>
      {styles.showHeader && (
        <div className="flex flex-col gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-sm font-medium text-white">{COMPANY.name}</p>
            <p className="mt-0.5 truncate text-xs text-gray-500">{getCompanyAddressShort()}</p>
          </div>
          <a
            href={COMPANY.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#FFD700] transition-colors hover:text-white"
          >
            Get Directions
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      )}

      <div className={`relative w-full ${styles.aspect}`}>
        <iframe
          title={`${COMPANY.name} location on Google Maps`}
          src={getMapEmbedUrl()}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <div className="company-map-overlay pointer-events-none absolute inset-0" aria-hidden />
      </div>
    </div>
  );
}
