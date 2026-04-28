"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

type HeaderProps = {
  isSignedIn: boolean;
};

export function Header({ isSignedIn }: HeaderProps) {
  const router = useRouter();

  async function signOut() {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <nav className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
      <Link href="/" className="flex items-center gap-3">
        <div className="relative h-28 w-28 shrink-0">
          <img
            src="/assets/gb-logo.png"
            alt="Ghostbusters logo"
            className="h-full w-full object-contain drop-shadow-[0_0_12px_rgba(239,68,68,0.35)]"
          />
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">
            GHGB Community Cards
          </p>
          <p className="text-xl font-black">Ghostbusters Trading Card Registry</p>
        </div>
      </Link>

      {isSignedIn ? (
        <button
          onClick={signOut}
          className="rounded-2xl border border-red-500 bg-red-600 px-5 py-2.5 font-black text-white shadow-lg shadow-red-950/50 transition hover:bg-red-500"
        >
          Sign out
        </button>
      ) : (
        <Link
          href="/login"
          className="rounded-2xl border border-red-500 bg-red-600 px-5 py-2.5 text-center font-black text-white shadow-lg shadow-red-950/50 transition hover:bg-red-500"
        >
          Sign in
        </Link>
      )}
    </nav>
  );
}