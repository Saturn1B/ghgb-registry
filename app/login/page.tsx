"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Background } from "@/components/Background";
import { supabase } from "@/lib/supabaseClient";

import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("");
    setIsLoading(true);

    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        router.push("/");
        router.refresh();
      }

      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });

        if (error) throw error;

        setMessage("Account created. You can now sign in.");
        setMode("signin");
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Authentication failed.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#070b09] text-zinc-100">
      <Background />

      <div className="relative mx-auto flex min-h-screen max-w-xl items-center px-6 py-12">
        <form
          onSubmit={submit}
          className="w-full rounded-[2rem] border border-zinc-800 bg-zinc-950/90 p-6 shadow-2xl shadow-black/40"
        >
          <div className="mb-6 text-center">
            <Link href="/" className="mx-auto block h-28 w-28">
                <img
                    src="/assets/gb-logo.png"
                    alt="Ghostbusters logo"
                    className="h-full w-full object-contain drop-shadow-[0_0_12px_rgba(239,68,68,0.35)]"
                />
            </Link>

            <p className="mt-4 text-sm font-black uppercase tracking-[0.35em] text-emerald-300">
              GHGB Registry
            </p>

            <h1 className="mt-3 text-4xl font-black">
              {mode === "signin" ? "Sign in" : "Create account"}
            </h1>

            <p className="mt-2 text-sm text-zinc-400">
              Sign in to track received, missing, and wanted cards.
            </p>
          </div>

          <div className="grid gap-4">
            <label>
              <span className="mb-2 block text-sm font-black text-zinc-300">
                Email
              </span>

              <input
                type="email"
                required
                className="w-full rounded-2xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-zinc-100 outline-none ring-emerald-400/40 placeholder:text-zinc-600 focus:ring-4"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
              />
            </label>

            <label>
                <span className="mb-2 block text-sm font-black text-zinc-300">
                    Password
                </span>

                <div className="relative">
                    <input
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={6}
                    className="w-full rounded-2xl border border-zinc-700 bg-zinc-900 px-4 py-3 pr-28 text-zinc-100 outline-none ring-emerald-400/40 placeholder:text-zinc-600 focus:ring-4"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Minimum 6 characters"
                    />

                    <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl bg-zinc-800 px-3 py-2 text-xs font-black text-zinc-300 transition hover:bg-zinc-700"
                    >
                    {showPassword ? "Hide" : "Show"}
                    </button>
                </div>
            </label>
          </div>

          {message && (
            <p className="mt-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-4 text-sm text-zinc-300">
              {message}
            </p>
          )}

          <button
            disabled={isLoading}
            className="mt-6 w-full rounded-2xl bg-red-600 px-6 py-3 font-black text-white shadow-lg shadow-red-950/50 transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading
              ? "Please wait..."
              : mode === "signin"
                ? "Sign in"
                : "Create account"}
          </button>

          <button
            type="button"
            onClick={() => {
              setMessage("");
              setMode((current) => (current === "signin" ? "signup" : "signin"));
            }}
            className="mt-4 w-full rounded-2xl bg-zinc-900 px-6 py-3 text-sm font-black text-zinc-300 transition hover:bg-zinc-800"
          >
            {mode === "signin"
              ? "Need an account? Create one"
              : "Already have an account? Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}