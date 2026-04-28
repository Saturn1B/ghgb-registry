"use client";

import { useEffect, useState } from "react";
import { Background } from "@/components/Background";

const bootLines = [
  "Initializing Ecto-Containment System...",
  "Scanning containment grid...",
  "Calibrating PKE meter...",
  "Charging proton packs...",
  "Cross-referencing Tobin's Spirit Guide...",
  "Cataloguing paranormal assets...",
  "Checking dimensional stability...",
  "Synchronizing Tobin archive...",
  "Running Ecto-1 diagnostics...",
  "Containment grid online.",
];

type BootTerminalProps = {
  minDurationMs?: number;
};

export function BootTerminal({ minDurationMs = 6000 }: BootTerminalProps) {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    setVisibleLines([]);

    const lineDelay = minDurationMs / (bootLines.length + 1);

    const timers = bootLines.map((line, index) =>
      window.setTimeout(() => {
        setVisibleLines((current) => [...current, line]);
      }, (index + 1) * lineDelay)
    );

    const cursorTimer = window.setInterval(() => {
      setCursorVisible((current) => !current);
    }, 450);

    return () => {
      timers.forEach(window.clearTimeout);
      window.clearInterval(cursorTimer);
    };
  }, [minDurationMs]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070b09] p-6 text-zinc-100">
      <Background />

      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_bottom,rgba(255,255,255,0.04)_0px,rgba(255,255,255,0.04)_1px,transparent_2px,transparent_5px)] opacity-40" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.65)_72%)]" />

      <div className="relative mx-auto flex min-h-[85vh] max-w-5xl items-center">
        <div className="relative w-full overflow-hidden rounded-[1.25rem] border-4 border-zinc-800 bg-[#11140f] p-4 shadow-2xl shadow-black">
          <div className="absolute inset-0 rounded-[1rem] border border-emerald-400/20" />

          <div className="mb-4 flex items-center justify-between border-b-2 border-zinc-800 pb-3">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.35em] text-red-500">
                Spengler Systems
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                Ecto containment boot sequence
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.8)]" />
              <div className="h-3 w-3 rounded-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.7)]" />
              <div
                className={`h-3 w-3 rounded-full ${
                  visibleLines.includes("Containment grid online.")
                    ? "bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.9)]"
                    : "bg-zinc-700"
                }`}
              />
            </div>
          </div>

          <div className="min-h-[360px] rounded-xl border border-zinc-800 bg-black/75 p-5 font-mono text-sm text-emerald-300 shadow-inner shadow-black md:text-base">
            <div className="mb-4 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-zinc-500">
              <span>PKE</span>
              <div className="h-px flex-1 bg-zinc-800" />
              <span>GRID STATUS</span>
            </div>

            <div className="space-y-2">
              {visibleLines.map((line, index) => {
                const isLast = line === "Containment grid online.";

                return (
                  <p
                    key={`${line}-${index}`}
                    className={
                      isLast
                        ? "rounded-lg border border-emerald-400/40 bg-emerald-400/10 px-3 py-2 font-black text-emerald-200 shadow-[0_0_20px_rgba(52,211,153,0.2)]"
                        : ""
                    }
                  >
                    <span className={isLast ? "text-emerald-300" : "text-emerald-500"}>
                      {isLast ? "✓" : ">"}
                    </span>{" "}
                    {line}
                  </p>
                );
              })}

              <p>
                <span className="text-emerald-500">&gt;</span>{" "}
                <span className={cursorVisible ? "opacity-100" : "opacity-0"}>
                  █
                </span>
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 text-[10px] uppercase tracking-[0.25em] text-zinc-500 md:grid-cols-3">
            <p>Trap relay: armed</p>
            <p>Proton stream: standby</p>
            <p>Mass sponge: nominal</p>
          </div>
        </div>
      </div>
    </main>
  );
}