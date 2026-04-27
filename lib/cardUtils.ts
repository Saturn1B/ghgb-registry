import type { Card, Creator, EnrichedCard } from "./types";

export function enrichCard(card: Card, creatorList: Creator[]): EnrichedCard {
  const creator = creatorList.find((item) => item.id === card.creatorId) ?? creatorList[0];

  return {
    ...card,
    creator,
    name: card.title,
  };
}

export function getInitialOwnedCards(cards: Card[]) {
  return Object.fromEntries(cards.map((card) => [card.id, Boolean(card.hasCard)]));
}

export function filterCards(cards: EnrichedCard[], query: string) {
  const normalized = query.toLowerCase().trim();

  if (!normalized) return cards;

  return cards.filter((card) =>
    [
      card.title,
      card.cardNumber,
      card.type,
      card.creator.displayName,
      card.creator.socialType,
      card.creator.socialUrl,
    ]
      .join(" ")
      .toLowerCase()
      .includes(normalized)
  );
}

export function filterByCollectionState(
  cards: EnrichedCard[],
  activeFilter: string,
  ownedCards: Record<string, boolean>,
  wantedCards: Record<string, boolean>
) {
  if (activeFilter === "received") return cards.filter((card) => ownedCards[card.id]);
  if (activeFilter === "missing") return cards.filter((card) => !ownedCards[card.id]);
  if (activeFilter === "wanted") return cards.filter((card) => wantedCards[card.id]);

  return cards;
}

export function filterByCreator(cards: EnrichedCard[], creatorFilter: string) {
  if (creatorFilter === "all-creators") return cards;
  return cards.filter((card) => card.creatorId === creatorFilter);
}

export function countCardsForCreator(cards: EnrichedCard[], creatorId: string) {
  return cards.filter((card) => card.creatorId === creatorId).length;
}

export function getCollectionProgress(ownedCards: Record<number, boolean>, totalCards: number) {
  if (!totalCards) return 0;

  const ownedCount = Object.values(ownedCards).filter(Boolean).length;

  return Math.round((ownedCount / totalCards) * 100);
}

export function getHeroCard(cards: EnrichedCard[]) {
  if (!cards.length) return null;

  const index = Math.floor(Math.random() * cards.length);

  return cards[index];
}