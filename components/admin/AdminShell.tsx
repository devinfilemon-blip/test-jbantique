"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { COMPANY } from "@/lib/company";

type NavChild = {
  label: string;
  href: string;
};

type NavGroup = {
  id: string;
  label: string;
  icon: React.ReactNode;
  href?: string;
  children?: NavChild[];
};

const NAV_GROUPS: NavGroup[] = [
  {
    id: "products",
    label: "Products",
    href: "/admin/products",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    children: [
      { label: "All Products", href: "/admin/products" },
      { label: "Add Product", href: "/admin/products/new" },
    ],
  },
  {
    id: "orders",
    label: "Orders",
    href: "/admin/orders",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
  },
  {
    id: "blog",
    label: "Blog",
    href: "/admin/blog",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 12h10" />
      </svg>
    ),
    children: [
      { label: "All Posts", href: "/admin/blog" },
      { label: "New Post", href: "/admin/blog/new" },
    ],
  },
  {
    id: "reviews",
    label: "Reviews",
    href: "/admin/reviews",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
];

function normalizePathname(pathname: string): string {
  return pathname.replace(/\/$/, "") || "/";
}

function getPageTitle(pathname: string): string {
  const path = normalizePathname(pathname);
  const segments = path.split("/").filter(Boolean);

  if (segments[1] === "products" && segments[2] === "new") return "Add Product";
  if (segments[1] === "blog" && segments[2] === "new") return "Add Blog Post";
  if (segments[1] === "products" && segments[3] === "edit") return "Edit Product";
  if (segments[1] === "blog" && segments[3] === "edit") return "Edit Blog Post";
  if (segments[1] === "orders" && segments.length === 3) return "Order Details";

  const titles: Record<string, string> = {
    "/admin/products": "Products",
    "/admin/orders": "Orders",
    "/admin/blog": "Blog",
    "/admin/reviews": "Customer Reviews",
  };

  return titles[path] ?? "Dashboard";
}

const BREADCRUMB_LABELS: Record<string, string> = {
  admin: "Dashboard",
  products: "Products",
  new: "Add New",
  orders: "Orders",
  blog: "Blog",
  reviews: "Reviews",
  edit: "Edit",
};

function getSegmentLabel(segment: string, segments: string[], index: number): string {
  if (segment === "new") {
    if (segments[index - 1] === "products") return "Add Product";
    if (segments[index - 1] === "blog") return "Add Blog Post";
  }

  if (segment === "edit") {
    if (segments[index - 2] === "products") return "Edit Product";
    if (segments[index - 2] === "blog") return "Edit Blog Post";
  }

  const label = BREADCRUMB_LABELS[segment] ?? segment.replace(/-/g, " ");
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function isActivePath(pathname: string, href: string): boolean {
  const path = normalizePathname(pathname);
  const target = normalizePathname(href);

  if (target === "/admin/products") {
    return path === "/admin/products";
  }

  return path === target || path.startsWith(`${target}/`);
}

function getBreadcrumbs(pathname: string): { label: string; href?: string }[] {
  const segments = normalizePathname(pathname).split("/").filter(Boolean);
  if (segments.length <= 1) {
    return [{ label: "Dashboard" }];
  }

  const crumbs: { label: string; href?: string }[] = [];
  let path = "";

  segments.forEach((segment, index) => {
    path += `/${segment}`;
    crumbs.push({
      label: getSegmentLabel(segment, segments, index),
      href: index < segments.length - 1 ? path : undefined,
    });
  });

  return crumbs;
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = normalizePathname(usePathname() ?? "/admin");
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const breadcrumbs = useMemo(() => getBreadcrumbs(pathname), [pathname]);
  const pageTitle = useMemo(() => getPageTitle(pathname), [pathname]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/admin";
  };

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const query = search.trim();
    if (!query) return;
    router.push(`/admin/products?search=${encodeURIComponent(query)}`);
  };

  const toggleGroup = (id: string) => {
    setExpanded((current) => ({ ...current, [id]: !current[id] }));
  };

  return (
    <div className="admin-shell min-h-screen bg-[#f3f4f8]">
      {sidebarOpen && (
        <button
          type="button"
          className="admin-sidebar-overlay lg:hidden"
          aria-label="Close menu"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`admin-sidebar ${sidebarOpen ? "admin-sidebar-open" : ""}`}>
        <div className="admin-sidebar-brand">
          <Link href="/admin/products" className="admin-sidebar-logo" onClick={() => setSidebarOpen(false)}>
            <span className="admin-sidebar-logo-mark">JB</span>
            <div>
              <p className="admin-sidebar-logo-title">{COMPANY.shortName}</p>
              <p className="admin-sidebar-logo-subtitle">Admin Panel</p>
            </div>
          </Link>
        </div>

        <nav className="admin-sidebar-nav">
          {NAV_GROUPS.map((group) => {
            const groupActive =
              (group.href && isActivePath(pathname, group.href)) ||
              group.children?.some((child) => isActivePath(pathname, child.href));
            const isOpen = expanded[group.id] ?? Boolean(groupActive);

            if (!group.children) {
              return (
                <Link
                  key={group.id}
                  href={group.href!}
                  className={`admin-nav-item ${groupActive ? "admin-nav-item-active" : ""}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  {group.icon}
                  <span>{group.label}</span>
                </Link>
              );
            }

            return (
              <div key={group.id} className="admin-nav-group">
                <button
                  type="button"
                  className={`admin-nav-item admin-nav-item-parent ${groupActive ? "admin-nav-item-active" : ""}`}
                  onClick={() => toggleGroup(group.id)}
                >
                  <span className="flex items-center gap-3">
                    {group.icon}
                    <span>{group.label}</span>
                  </span>
                  <svg
                    className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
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

                {isOpen && (
                  <div className="admin-nav-children">
                    {group.children.map((child) => {
                      const childActive = isActivePath(pathname, child.href);
                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`admin-nav-child ${childActive ? "admin-nav-child-active" : ""}`}
                          onClick={() => setSidebarOpen(false)}
                        >
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          <Link href="/" className="admin-nav-item mt-4" onClick={() => setSidebarOpen(false)}>
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            <span>View Store</span>
          </Link>
        </nav>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-icon-btn lg:hidden"
              aria-label="Open menu"
              onClick={() => setSidebarOpen(true)}
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <button type="button" className="admin-icon-btn hidden sm:inline-flex" aria-label="Notifications">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <button type="button" className="admin-icon-btn hidden sm:inline-flex" aria-label="Settings">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>

          <form className="admin-search" onSubmit={handleSearch}>
            <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products & orders..."
              className="admin-search-input"
            />
          </form>

          <div className="admin-user">
            <div className="admin-user-avatar">A</div>
            <div className="hidden sm:block">
              <p className="admin-user-name">Admin</p>
              <p className="admin-user-role">Administrator</p>
            </div>
            <button type="button" onClick={handleLogout} className="admin-logout-btn">
              Logout
            </button>
          </div>
        </header>

        <main className="admin-content">
          <div className="admin-page-head">
            <h1 className="admin-page-title">{pageTitle.toUpperCase()}</h1>
            <nav className="admin-breadcrumbs" aria-label="Breadcrumb">
              {breadcrumbs.map((crumb, index) => (
                <span key={`${crumb.label}-${index}`} className="flex items-center gap-2">
                  {index > 0 && <span className="text-violet-300">/</span>}
                  {crumb.href ? (
                    <Link href={crumb.href} className="admin-breadcrumb-link">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="admin-breadcrumb-current">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
          </div>

          <div className="admin-panel">{children}</div>
        </main>

        <footer className="admin-footer">
          <p>
            <span suppressHydrationWarning>{new Date().getFullYear()}</span> © {COMPANY.name}
          </p>
          <p>Development and Concept by infilemon.com</p>
        </footer>
      </div>
    </div>
  );
}
