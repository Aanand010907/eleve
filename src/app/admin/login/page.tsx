"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("owner@eleve-bhuj.local");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Sign in failed.");
        setLoading(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-midnight px-5 py-16 text-ivory">
      <div className="w-full max-w-md border border-champagne/20 bg-[#161513] p-7 sm:p-10">
        <div className="flex items-center gap-2.5 text-champagne">
          <Lock className="h-4 w-4" aria-hidden="true" />
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.26em]">
            ÉLEVÉ Owner Studio
          </p>
        </div>

        <h1 className="mt-4 font-serif text-3xl font-normal text-ivory">
          Private Sign In
        </h1>
        <p className="mt-2 font-sans text-xs leading-relaxed text-mocha">
          Manage salon photographs, services, offers, reviews, and business
          details.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label
              htmlFor="admin-email"
              className="block font-sans text-[11px] uppercase tracking-[0.2em] text-mocha"
            >
              Owner Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 h-12 w-full border border-champagne/25 bg-midnight px-3.5 font-sans text-sm text-ivory focus:border-champagne focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block font-sans text-[11px] uppercase tracking-[0.2em] text-mocha"
            >
              Passphrase
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 h-12 w-full border border-champagne/25 bg-midnight px-3.5 font-sans text-sm text-ivory focus:border-champagne focus:outline-none"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="border border-red-400/30 bg-red-950/40 px-3.5 py-2.5 font-sans text-xs text-red-200"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="h-12 w-full border border-champagne bg-champagne font-sans text-xs font-medium uppercase tracking-[0.2em] text-midnight transition-colors hover:bg-[#e3c691] disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="mt-6 border-t border-champagne/15 pt-5 text-center">
          <Link
            href="/"
            className="font-sans text-[11px] uppercase tracking-[0.2em] text-mocha hover:text-champagne"
          >
            Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
