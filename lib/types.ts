export type SocialType =
  | "instagram"
  | "facebook"
  | "x"
  | "tiktok"
  | "youtube"
  | "website"
  | "other";

export type Creator = {
  id: string;
  displayName: string;
  socialType: SocialType;
  socialUrl: string;
};

export type CardType = "individual" | "group" | "variant" | "event";

export type Card = {
  id: string;
  creatorId: string;
  title: string;
  cardNumber: string;
  type: CardType;
  bio: string;
  hasCard: boolean;
  frontImage: string;
  backImage: string;
};

export type EnrichedCard = Card & {
  creator: Creator;
  name: string;
};