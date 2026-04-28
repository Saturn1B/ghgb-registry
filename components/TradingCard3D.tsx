"use client";

import { useState } from "react";
import type { EnrichedCard } from "@/lib/types";

function getTiltStyle(clientX: number, clientY: number, rect: DOMRect) {
  const x = clientX - rect.left;
  const y = clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateY = ((x - centerX) / centerX) * 10;
  const rotateX = -((y - centerY) / centerY) * 10;

  return {
    rotateX: Number(rotateX.toFixed(2)),
    rotateY: Number(rotateY.toFixed(2)),
  };
}

type Props = {
  card: EnrichedCard;
  owned?: boolean;
  wanted?: boolean;
  displayOnly?: boolean;
  featured?: boolean;
  onToggleOwned?: () => void;
  onToggleWanted?: () => void;
};

export function TradingCard3D({
  card,
  owned = false,
  wanted = false,
  displayOnly = false,
  featured = false,
  onToggleOwned,
  onToggleWanted,
}: Props) {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  return (
    <div className={featured ? "mx-auto w-full max-w-[330px]" : "mx-auto w-full max-w-[260px]"}>
      <button
        type="button"
        onClick={() => {
            setTilt({ rotateX: 0, rotateY: 0 });
            setFlipped((current) => !current);
        }}
        onMouseMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          setTilt(getTiltStyle(event.clientX, event.clientY, rect));
        }}
        onMouseLeave={() => setTilt({ rotateX: 0, rotateY: 0 })}
        className="group block w-full cursor-pointer outline-none"
        style={{ perspective: "1200px" }}
      >
        <div
          className={`relative aspect-[744/1039] w-full rounded-[1.35rem] transition-transform duration-150 ease-out`}
          style={{
            transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          <div
            className="absolute inset-0 transition-transform duration-500"
            style={{
              transformStyle: "preserve-3d",
              transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
            }}
          >
            <CardFace src={card.frontImage} alt={`Front of ${card.cardNumber}`} />
            <CardFace src={card.backImage} alt={`Back of ${card.cardNumber}`} back />

            {!displayOnly && (<ContainmentStatusLights contained={owned} />)}
          </div>
        </div>
      </button>

      {!displayOnly && (
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onToggleOwned}
            className={`rounded-2xl px-3 py-3 text-sm font-black transition ${
              owned
                ? "bg-emerald-400 text-zinc-950 hover:bg-emerald-300"
                : "bg-zinc-800 text-zinc-200 hover:bg-zinc-700"
            }`}
          >
            {owned ? "Received" : "Missing"}
          </button>

          <button
            type="button"
            onClick={onToggleWanted}
            className={`rounded-2xl px-3 py-3 text-sm font-black transition ${
              wanted
                ? "bg-red-600 text-white hover:bg-red-500"
                : "bg-zinc-800 text-zinc-200 hover:bg-zinc-700"
            }`}
          >
            {wanted ? "Wanted" : "Want it"}
          </button>
        </div>
      )}
    </div>
  );
}

function CardFace({
  src,
  alt,
  back = false,
}: {
  src: string;
  alt: string;
  back?: boolean;
}) {
  return (
    <div
      className="absolute inset-0 overflow-hidden rounded-[1.35rem] border border-zinc-800 bg-zinc-950 shadow-2xl shadow-black/60"
      style={{
        backfaceVisibility: "hidden",
        transform: back ? "rotateY(180deg)" : "rotateY(0deg)",
      }}
    >
      <img src={src} alt={alt} className="h-full w-full object-cover" />

      <div className="pointer-events-none absolute inset-0 rounded-[1.35rem] bg-[linear-gradient(115deg,transparent_0%,rgba(255,255,255,0.16)_35%,transparent_50%)] opacity-0 mix-blend-screen transition group-hover:opacity-100" />
    </div>
  );
}

function ContainmentStatusLights({
    contained,
  }: {
    contained: boolean;
  }) {
  return (
    <div className="pointer-events-none absolute left-3 top-3 z-50 flex items-center gap-2 rounded-full border border-zinc-700/70 bg-black/55 px-2 py-1 backdrop-blur-sm">
      <span
        className={`containment-light ${
          contained
            ? "containment-red-off"
            : "containment-red-on"
        }`}
      />

      <span
        className={`containment-light ${
          contained
            ? "containment-green-on"
            : "containment-green-off"
        }`}
      />
    </div>
  );
}