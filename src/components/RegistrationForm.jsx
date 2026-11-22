"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegistrationForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(event.target);
    const email = form.get("email");
    const password = form.get("password");

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (res.ok) router.push("/todos");
      else setError((await res.json()).message);
    } catch (err) {
      console.log(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <h2 className="text-2xl font-semibold">Register</h2>

      <form
        onSubmit={handleSubmit}
        className="flex w-full flex-col items-center gap-4">
        <label className="flex w-full flex-col gap-1">
          Email:
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            className="rounded border border-accent bg-surface px-3 py-2 focus:border-accent-strong focus:outline-hidden focus:ring-2 focus:ring-accent/40"
          />
        </label>

        <label className="flex w-full flex-col gap-1">
          Password:
          <input
            type="password"
            name="password"
            minLength={8}
            maxLength={72}
            autoComplete="new-password"
            required
            className="rounded border border-accent bg-surface px-3 py-2 focus:border-accent-strong focus:outline-hidden focus:ring-2 focus:ring-accent/40"
          />
          <span className="text-sm text-muted">At least 8 characters</span>
        </label>

        <button
          disabled={loading}
          className="w-full cursor-pointer rounded bg-button px-4 py-2 font-semibold text-white hover:bg-button-hover disabled:cursor-not-allowed disabled:opacity-50">
          {loading ? "Registering Account..." : "Register Account"}
        </button>
      </form>

      {error && (
        <p role="alert" className="text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
