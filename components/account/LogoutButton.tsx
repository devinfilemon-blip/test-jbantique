"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CustomerLogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    await fetch("/api/account/logout", { method: "POST" });
    router.push("/account/login");
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      className="border-2 border-gray-300 hover:border-[#0046be] hover:bg-[#0046be] text-gray-800 hover:text-white font-bold text-sm uppercase tracking-wide px-6 py-2.5 transition-colors disabled:opacity-50"
    >
      {loading ? "Logging out..." : "Log Out"}
    </button>
  );
}
