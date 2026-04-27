import { countCardsForCreator } from "@/lib/cardUtils";
import type { Creator, EnrichedCard } from "@/lib/types";
import { TradingCard3D } from "@/components/TradingCard3D";

type CardRegistryProps = {
  cards: EnrichedCard[];
  allCards: EnrichedCard[];
  creators: Creator[];
  query: string;
  setQuery: (value: string) => void;
  activeFilter: string;
  setActiveFilter: (value: string) => void;
  creatorFilter: string;
  setCreatorFilter: (value: string) => void;
  isSignedIn: boolean;
  ownedCards: Record<string, boolean>;
  wantedCards: Record<string, boolean>;
  setOwnedCards: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  setWantedCards: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  onToggleOwned: (cardId: string) => void;
  onToggleWanted: (cardId: string) => void;
};

export function CardRegistry({
  cards,
  allCards,
  creators,
  query,
  setQuery,
  activeFilter,
  setActiveFilter,
  creatorFilter,
  setCreatorFilter,
  isSignedIn,
  ownedCards,
  wantedCards,
  setOwnedCards,
  setWantedCards,
  onToggleOwned,
  onToggleWanted,
}: CardRegistryProps) {
  return (
    <section className="rounded-[2rem] border border-zinc-800 bg-zinc-950/80 p-5 shadow-xl backdrop-blur">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h2 className="text-2xl font-black">Card Registry</h2>
          <p className="text-zinc-400">
            Filter by collection status, creator account, or search by card info.
          </p>

          {isSignedIn && (
            <div className="mt-4 flex flex-wrap gap-2">
                {["all", "received", "missing", "wanted"].map((filter) => (
                <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-2xl px-4 py-2 text-sm font-black capitalize transition ${
                    activeFilter === filter
                        ? "bg-emerald-400 text-zinc-950"
                        : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
                    }`}
                >
        {filter}
      </button>
    ))}
  </div>
)}
        </div>

        <div className="grid w-full gap-3 md:w-[30rem]">
          <input
            className="w-full rounded-2xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-zinc-100 outline-none ring-emerald-400/40 placeholder:text-zinc-600 focus:ring-4"
            placeholder="Search by card, creator, handle, country..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />

          <select
            className="w-full rounded-2xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-zinc-100 outline-none ring-emerald-400/40 focus:ring-4"
            value={creatorFilter}
            onChange={(event) => setCreatorFilter(event.target.value)}
          >
            <option value="all-creators">
              All creators and groups ({allCards.length} cards)
            </option>

            {creators.map((creator) => (
              <option key={creator.id} value={creator.id}>
                {creator.displayName} — {countCardsForCreator(allCards, creator.id)} card(s)
              </option>
            ))}
          </select>
        </div>
      </div>

      {!isSignedIn && (
        <p className="mt-4 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
          Sign in to track received, missing, and wanted cards.
        </p>
      )}

      <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <article
            key={card.id}
            className="rounded-[1.75rem] border border-zinc-800 bg-zinc-900/65 p-4 shadow-xl shadow-black/30"
          >
            <TradingCard3D
              card={card}
              owned={ownedCards[card.id]}
              wanted={wantedCards[card.id]}
              displayOnly={!isSignedIn}
              onToggleOwned={() => onToggleOwned(card.id)}
              onToggleWanted={() => onToggleWanted(card.id)}
            />

            <div className="mt-5 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-xl font-black">{card.name}</h3>
                <a
                    href={card.creator.socialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-bold text-emerald-300 hover:text-emerald-200"
                >
                    {card.creator.displayName}
                </a>
              </div>

              <div className="text-right">
                <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-black text-white">
                  {card.cardNumber}
                </span>
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                  {card.type}
                </p>
              </div>
            </div>

          </article>
        ))}
      </div>
    </section>
  );
}