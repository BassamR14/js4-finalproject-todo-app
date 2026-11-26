"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/");
      router.refresh();
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      className="cursor-pointer rounded-lg bg-button px-4 py-2 text-white transition-colors hover:bg-button-hover disabled:cursor-not-allowed disabled:opacity-50">
      {loading ? "Logging out..." : "Log out"}
    </button>
  );
}
