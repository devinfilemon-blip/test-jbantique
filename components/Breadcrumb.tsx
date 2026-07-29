import Link from "next/link";
import SiteContainer from "./SiteContainer";

export default function Breadcrumb({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <div className="bg-black/95 border-b border-white/10">
      <SiteContainer>
        <nav
          className="py-2.5 text-xs sm:text-sm text-gray-400 overflow-x-auto whitespace-nowrap"
          aria-label="Breadcrumb"
        >
          {items.map((item, i) => (
            <span key={`${item.label}-${i}`}>
              {i > 0 && <span className="mx-2 text-white/20">/</span>}
              {item.href ? (
                <Link href={item.href} className="hover:text-[#FFD700] transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className="text-white/80 inline-block max-w-[50vw] sm:max-w-none truncate align-bottom capitalize">
                  {item.label}
                </span>
              )}
            </span>
          ))}
        </nav>
      </SiteContainer>
    </div>
  );
}
