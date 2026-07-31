"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { SHOP_CATEGORIES } from "@/lib/categories";
import Logo from "./Logo";
import SiteContainer from "./SiteContainer";
import AccountLink from "./account/AccountLink";

type NavLink = {
  label: string;
  href: string;
  highlight?: boolean;
  mobileLabel?: string;
  children?: { label: string; href: string }[];
};

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  {
    label: "Categories",
    href: "/banknotes",
    children: SHOP_CATEGORIES.map((c) => ({
      label: c.label,
      href: c.href,
    })),
  },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "About Us", href: "/about" },
      { label: "Shipping Policy", href: "/about/shipping" },
      { label: "Payment Options", href: "/about/payment" },
      { label: "Return & Refund Policy", href: "/about/returns" },
      { label: "Terms of Service", href: "/about/terms" },
      { label: "Privacy Policy", href: "/about/privacy" },
    ],
  },
  { label: "New Arrivals", href: "/new-arrivals", highlight: true },
  { label: "Club", href: "/collection-club", mobileLabel: "Collection Club" },
  { label: "Blog", href: "/blog" },
];

function isLinkActive(pathname: string, link: NavLink): boolean {
  if (link.href === "/") return pathname === "/";
  if (link.href === "/new-arrivals") return pathname.startsWith("/new-arrivals");
  if (link.href === "/collection-club") return pathname.startsWith("/collection-club");
  if (link.href === "/blog") return pathname.startsWith("/blog");
  if (link.label === "Categories") {
    return (
      pathname.startsWith("/banknotes") ||
      pathname.startsWith("/coins") ||
      pathname.startsWith("/accessories")
    );
  }
  if (link.label === "About Us") return pathname.startsWith("/about");
  return pathname === link.href || pathname.startsWith(`${link.href}/`);
}

function NavLinks({
  pathname,
  activeDropdown,
  setActiveDropdown,
  className = "",
}: {
  pathname: string;
  activeDropdown: string | null;
  setActiveDropdown: (v: string | null) => void;
  className?: string;
}) {
  return (
    <ul className={`flex items-center ${className}`}>
      {NAV_LINKS.map((link) => {
        const active = isLinkActive(pathname, link);

        return (
          <li
            key={link.href}
            className="relative"
            onMouseEnter={() => link.children && setActiveDropdown(link.label)}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link
              href={link.href}
              className={`flex items-center gap-1.5 px-3 lg:px-4 py-3 text-sm lg:text-[15px] font-medium transition-colors border-b-2 ${
                active
                  ? "text-[#FFD700] border-[#FFD700]"
                  : "text-white/90 border-transparent hover:text-[#FFD700] hover:border-[#FFD700]/40"
              } ${link.highlight && !active ? "text-[#FFD700]/95" : ""}`}
            >
              {link.label}
              {link.children && (
                <svg
                  className={`w-3.5 h-3.5 transition-transform ${
                    activeDropdown === link.label ? "rotate-180 opacity-100" : "opacity-70"
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </Link>

            {link.children && activeDropdown === link.label && (
              <div className="absolute top-full left-0 pt-1 z-50">
                <div className="bg-[#111] border border-white/10 rounded-lg shadow-2xl min-w-[240px] py-1.5 overflow-hidden">
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-4 py-2.5 text-sm text-white/85 hover:bg-white/5 hover:text-[#FFD700] transition-colors"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function MobileNavMenu({
  pathname,
  onClose,
}: {
  pathname: string;
  onClose: () => void;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="max-h-[min(75vh,560px)] overflow-y-auto overscroll-contain">
      {NAV_LINKS.map((link) => {
        const active = isLinkActive(pathname, link);

        return (
          <div key={link.href}>
            {link.children ? (
              <>
                <div
                  className={`flex w-full items-center border-b border-white/10 ${
                    active ? "text-[#FFD700]" : "text-white/90"
                  }`}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="flex-1 py-3.5 text-base font-medium"
                  >
                    {link.mobileLabel ?? link.label}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setExpanded(expanded === link.label ? null : link.label)}
                    className="flex min-h-11 min-w-11 items-center justify-center"
                    aria-label={`Expand ${link.label}`}
                    aria-expanded={expanded === link.label}
                  >
                    <svg
                      className={`w-4 h-4 transition-transform ${expanded === link.label ? "rotate-180" : ""}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      aria-hidden
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
                {expanded === link.label &&
                  link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={onClose}
                      className="block py-3 pl-4 text-sm font-medium border-b border-white/10 text-white/75 hover:text-[#FFD700]"
                    >
                      {child.label}
                    </Link>
                  ))}
              </>
            ) : (
              <Link
                href={link.href}
                onClick={onClose}
                className={`block py-3.5 text-base font-medium border-b border-white/10 ${
                  active ? "text-[#FFD700]" : "text-white/90"
                }`}
              >
                {link.mobileLabel ?? link.label}
              </Link>
            )}
          </div>
        );
      })}
    </div>
  );
}

function WishlistLink() {
  return (
    <Link
      href="/account/wishlist"
      className="flex min-h-11 min-w-11 items-center justify-center shrink-0 text-white hover:text-[#FFD700] transition-colors"
      aria-label="Wishlist"
    >
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    </Link>
  );
}

function CartButton({ totalItems }: { totalItems: number }) {
  return (
    <Link
      href="/cart"
      className="flex min-h-11 min-w-11 items-center justify-center gap-2 group shrink-0"
      aria-label="Open shopping cart"
    >
      <div className="relative">
        <svg className="w-6 h-6 sm:w-7 sm:h-7 text-[#FFD700]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0020 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
        </svg>
        {totalItems > 0 && (
          <span className="absolute -top-1.5 -right-1.5 bg-[#FFD700] text-black text-[10px] font-bold min-w-5 h-5 px-1 rounded-full flex items-center justify-center">
            {totalItems}
          </span>
        )}
      </div>
      <span className="text-white font-medium text-sm group-hover:text-[#FFD700] transition-colors hidden md:inline">
        My Cart
      </span>
    </Link>
  );
}

function MenuButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <button
      className="flex min-h-11 min-w-11 items-center justify-center shrink-0 text-white"
      onClick={onToggle}
      aria-label="Toggle menu"
      aria-expanded={open}
    >
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        {open ? (
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        ) : (
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        )}
      </svg>
    </button>
  );
}

export default function Header() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";
  const closeMobile = () => setMobileOpen(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <header
      className={`z-50 text-white w-full ${
        isHome
          ? "absolute top-0 left-0 right-0 bg-gradient-to-b from-black/85 via-black/55 to-transparent"
          : "sticky top-0 bg-black/95 backdrop-blur-md border-b border-white/10"
      }`}
    >
      <SiteContainer className="flex items-center justify-between gap-2 sm:gap-3 py-2.5 sm:py-3 md:py-4">
        <Logo compact className="min-w-0 max-w-[42vw] sm:max-w-none" />

        <nav className="hidden xl:flex items-center flex-1 justify-center min-w-0">
          <NavLinks
            pathname={pathname}
            activeDropdown={activeDropdown}
            setActiveDropdown={setActiveDropdown}
          />
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-2 md:gap-4 shrink-0">
          <WishlistLink />
          <CartButton totalItems={totalItems} />
          <AccountLink compact />
          <div className="xl:hidden">
            <MenuButton open={mobileOpen} onToggle={() => setMobileOpen(!mobileOpen)} />
          </div>
        </div>
      </SiteContainer>

      {mobileOpen && (
        <div className="xl:hidden">
          <button
            type="button"
            className="fixed inset-0 z-40 bg-black/60"
            aria-label="Close menu"
            onClick={closeMobile}
          />
          <div className="relative z-50 bg-black/98 backdrop-blur-md border-t border-white/10 shadow-2xl">
            <SiteContainer className="py-2 pb-4">
              <MobileNavMenu pathname={pathname} onClose={closeMobile} />
            </SiteContainer>
          </div>
        </div>
      )}
    </header>
  );
}
