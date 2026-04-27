import { TradingCard3D } from "@/components/TradingCard3D";
import type { EnrichedCard } from "@/lib/types";

type HeroCardProps = {
  card: EnrichedCard;
};

export function HeroCard({ card }: HeroCardProps) {
  return (
    <div className="relative w-full max-w-[340px] rounded-[2rem] border border-emerald-400/20 bg-zinc-950/50 p-5 shadow-[0_0_55px_rgba(34,197,94,0.18)]">
      <div className="absolute -left-8 top-10 h-40 w-40 rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="absolute -right-8 bottom-10 h-40 w-40 rounded-full bg-red-600/25 blur-3xl" />

      <div className="relative">
        <TradingCard3D card={card} displayOnly featured />
      </div>

      <div className="mt-4 text-center">
        <p className="text-xs font-black uppercase tracking-[0.25em] text-emerald-300">
          Featured card
        </p>
        <p className="mt-1 text-lg font-black">{card.name}</p>
        <p className="text-sm text-zinc-400">
          {card.cardNumber} · {card.creator.displayName}
        </p>
      </div>
    </div>
  );
}