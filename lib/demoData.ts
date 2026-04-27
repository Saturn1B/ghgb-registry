import type { Card, Creator } from "./types";

export const creators: Creator[] = [
  {
    id: "phobos-random",
    displayName: "Phobos Random",
    socialType: "instagram",
    socialUrl: "https://instagram.com/phobosrandom",
  },
  {
    id: "green-haired-ghostbuster",
    displayName: "The Green Haired Ghostbuster",
    socialType: "facebook",
    socialUrl: "https://facebook.com/greenhairedghostbuster",
  },
];

export const starterCards: Card[] = [
  {
    id: "1",
    creatorId: "phobos-random",
    title: "Machado",
    cardNumber: "GHGB-092",
    type: "individual",
    bio: "Machado trading card, proton pack build and GB cosplay profile.",
    hasCard: true,
    frontImage: "/assets/card-front.jpg",
    backImage: "/assets/card-back.jpg",
  },
  {
    id: "2",
    creatorId: "phobos-random",
    title: "Machado Variant",
    cardNumber: "GHGB-093",
    type: "variant",
    bio: "Alternate card version for events, signatures, or special prints.",
    hasCard: false,
    frontImage: "/assets/card-front.jpg",
    backImage: "/assets/card-back.jpg",
  },
  {
    id: "3",
    creatorId: "green-haired-ghostbuster",
    title: "The Green Haired Ghostbuster",
    cardNumber: "GHGB-001",
    type: "individual",
    bio: "Creator card for the GHGB community trading card project.",
    hasCard: true,
    frontImage: "/assets/card-front.jpg",
    backImage: "/assets/card-back.jpg",
  },
  {
    id: "4",
    creatorId: "paris-squad",
    title: "Paris Ghostbusters Squad",
    cardNumber: "GHGB-014",
    type: "group",
    bio: "Group card attached to a shared team account.",
    hasCard: false,
    frontImage: "/assets/card-front.jpg",
    backImage: "/assets/card-back.jpg",
  },
];