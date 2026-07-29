"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface Customer {
  firstName: string;
  lastName: string;
  email: string;
}

function AccountIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
      />
    </svg>
  );
}

export default function AccountLink({ compact = false }: { compact?: boolean }) {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch("/api/account/me")
      .then((res) => res.json())
      .then((data) => {
        setCustomer(data.customer);
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);

  if (compact) {
    if (!loaded) {
      return (
        <div className="p-2 text-white/70" aria-hidden>
          <AccountIcon />
        </div>
      );
    }

    return (
      <Link
        href={customer ? "/account" : "/account/login"}
        className="flex min-h-11 min-w-11 items-center justify-center text-white hover:text-[#FFD700] transition-colors shrink-0"
        aria-label={customer ? "My Account" : "Sign In"}
      >
        <AccountIcon />
      </Link>
    );
  }

  if (!loaded) {
    return (
      <div className="flex items-center gap-2 text-sm text-white/70 py-3 shrink-0">
        <span>Sign In</span>
        <span className="text-white/30 hidden sm:inline">|</span>
        <span className="hidden sm:inline">Register</span>
      </div>
    );
  }

  if (customer) {
    return (
      <Link
        href="/account"
        className="text-sm text-white hover:text-[#FFD700] transition-colors py-3 shrink-0"
      >
        My Account
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-2 text-sm py-3 shrink-0">
      <Link
        href="/account/login"
        className="text-white hover:text-[#FFD700] transition-colors"
      >
        Sign In
      </Link>
      <span className="text-white/30 hidden sm:inline">|</span>
      <Link
        href="/account/register"
        className="text-white hover:text-[#FFD700] transition-colors hidden sm:inline"
      >
        Register
      </Link>
    </div>
  );
}
