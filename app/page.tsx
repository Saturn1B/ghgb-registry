"use client";

import { motion } from "framer-motion";
import { creators, starterCards } from "@/lib/demoData";
import {
  enrichCard,
  filterByCollectionState,
  filterByCreator,
  filterCards,
  getCollectionProgress,
  getHeroCard,
  getInitialOwnedCards,
} from "@/lib/cardUtils";
import { Background } from "@/components/Background";
import { Header } from "@/components/Header";
import { HeroCard } from "@/components/HeroCard";
import { ProjectCredits } from "@/components/ProjectCredits";
import { StatsPanel } from "@/components/StatsPanel";
import { CardRegistry } from "@/components/CardRegistry";
import { Footer } from "@/components/Footer";
import { BootTerminal } from "@/components/BootTerminal";
import { useSupabaseUser } from "@/lib/useSupabaseUser";

import { useEffect, useMemo, useState } from "react";
import { getCardsFromSupabase } from "@/lib/supabaseCards";
import type { EnrichedCard } from "@/lib/types";

import { getUserCards, setUserCardStatus } from "@/lib/userCards";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [creatorFilter, setCreatorFilter] = useState("all-creators");
  const { user, isSignedIn, isLoadingUser } = useSupabaseUser();

  const [cards, setCards] = useState<EnrichedCard[]>([]);
  const [isLoadingCards, setIsLoadingCards] = useState(true);

  const BOOT_DURATION_MS = 4200;
  const BOOT_STORAGE_KEY = "ghgb_boot_seen";

  const [bootComplete, setBootComplete] = useState(() => {
    if (typeof window === "undefined") return false;
    return sessionStorage.getItem(BOOT_STORAGE_KEY) === "true";
  });

  useEffect(() => {
    if (bootComplete) return;

    const timer = window.setTimeout(() => {
      sessionStorage.setItem(BOOT_STORAGE_KEY, "true");
      setBootComplete(true);
    }, BOOT_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [bootComplete]);

  useEffect(() => {
    async function loadCards() {
      try {
        const cardsFromDb = await getCardsFromSupabase();
        setCards(cardsFromDb);
      } catch (error) {
        console.error("Could not load cards from Supabase", error);
        setCards([]);
      } finally {
        setIsLoadingCards(false);
      }
    }

    loadCards();
  }, []);

  useEffect(() => {
    async function loadUserCollection() {
      if (!user) {
        setOwnedCards({});
        setWantedCards({});
        return;
      }

      try {
        const rows = await getUserCards(user.id);

        const received: Record<string, boolean> = {};
        const wanted: Record<string, boolean> = {};

        for (const row of rows) {
          if (row.status === "received") received[row.card_id] = true;
          if (row.status === "wanted") wanted[row.card_id] = true;
        }

        setOwnedCards(received);
        setWantedCards(wanted);
      } catch (error) {
        console.error("Could not load user collection", error);
        setOwnedCards({});
        setWantedCards({});
      }
    }

    loadUserCollection();
  }, [user]);

  const [ownedCards, setOwnedCards] = useState<Record<string, boolean>>({});
  const [wantedCards, setWantedCards] = useState<Record<string, boolean>>({});

  const heroCard = useMemo(() => {
    if (!cards.length) return null;
    return getHeroCard(cards) ?? cards[0];
  }, [cards]);

  const creatorsFromCards = useMemo(() => {
    const map = new Map();
    for (const card of cards) {
      map.set(card.creator.id, card.creator);
    }
    return Array.from(map.values());
  }, [cards]);

  const filteredCards = useMemo(() => {
    const searched = filterCards(cards, query);
    const byCreator = filterByCreator(searched, creatorFilter);
    return filterByCollectionState(byCreator, activeFilter, ownedCards, wantedCards);
  }, [cards, query, creatorFilter, activeFilter, ownedCards, wantedCards]);

  const ownedCount = Object.values(ownedCards).filter(Boolean).length;
  const wantedCount = Object.values(wantedCards).filter(Boolean).length;
  const missingCount = Math.max(cards.length - ownedCount, 0);
  const progress = getCollectionProgress(ownedCards, cards.length);

  if (isLoadingCards || !bootComplete) {
    return <BootTerminal minDurationMs={BOOT_DURATION_MS} />;
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#070b09] text-zinc-100">
      <Background />

      <div className="relative mx-auto max-w-7xl px-6 py-8">
        <Header isSignedIn={isSignedIn} />

        <section className="grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-4 inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-bold text-emerald-200">
              Scanning and Cataloguing the GHGB Card Network
            </div>

            <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
              A community containment grid for GHGB cards.
            </h1>

            <p className="mt-5 max-w-2xl text-lg text-zinc-300">
              Track received, missing, and wanted cards, then browse every card linked to a cosplayer, creator account, or group account.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
            className="flex justify-center lg:justify-end lg:-mt-10"
          >
            {heroCard && <HeroCard card={heroCard} />}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <ProjectCredits />
          </motion.div>
        </section>

        <section className="mb-8">
          {isSignedIn ? (
            <StatsPanel
              total={cards.length}
              creatorCount={creatorsFromCards.length}
              ownedCount={ownedCount}
              missingCount={missingCount}
              wantedCount={wantedCount}
              progress={progress}
            />
          ) : (
            <div className="rounded-[1.5rem] border border-emerald-400/30 bg-zinc-950/80 p-5 text-sm text-zinc-300 shadow-xl shadow-black/20">
              <p className="font-black text-emerald-300">Track your collection</p>
              <p className="mt-2">
                Sign in to mark cards as received, missing, or wanted and track your progress.
              </p>
            </div>
          )}
        </section>

        <CardRegistry
          cards={filteredCards}
          allCards={cards}
          creators={creatorsFromCards}
          query={query}
          setQuery={setQuery}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          creatorFilter={creatorFilter}
          setCreatorFilter={setCreatorFilter}
          isSignedIn={isSignedIn}
          ownedCards={ownedCards}
          wantedCards={wantedCards}
          setOwnedCards={setOwnedCards}
          setWantedCards={setWantedCards}
          onToggleOwned={toggleReceived}
          onToggleWanted={toggleWanted}
        />
        <Footer />
      </div>
    </main>
  );

  async function toggleReceived(cardId: string) {
    if (!user) return;

    const isCurrentlyReceived = ownedCards[cardId];
    const nextStatus = isCurrentlyReceived ? "missing" : "received";

    await setUserCardStatus(user.id, cardId, nextStatus);

    setOwnedCards((current) => ({
      ...current,
      [cardId]: !isCurrentlyReceived,
    }));

    if (nextStatus === "received") {
      setWantedCards((current) => ({
        ...current,
        [cardId]: false,
      }));
    }
  }

  async function toggleWanted(cardId: string) {
    if (!user) return;

    const isCurrentlyWanted = wantedCards[cardId];
    const nextStatus = isCurrentlyWanted ? "missing" : "wanted";

    await setUserCardStatus(user.id, cardId, nextStatus);

    setWantedCards((current) => ({
      ...current,
      [cardId]: !isCurrentlyWanted,
    }));

    if (nextStatus === "wanted") {
      setOwnedCards((current) => ({
        ...current,
        [cardId]: false,
      }));
    }
  }
}
