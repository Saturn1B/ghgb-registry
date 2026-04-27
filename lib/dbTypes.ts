export type DbCreator = {
  id: string;
  display_name: string;
  social_type: "instagram" | "facebook" | "x" | "tiktok" | "youtube" | "website" | "other";
  social_url: string | null;
  created_at: string;
};

export type DbCard = {
  id: string;
  creator_id: string;
  title: string;
  card_number: string;
  type: "individual" | "group" | "variant" | "event";
  bio: string | null;
  front_image_url: string | null;
  back_image_url: string | null;
  created_at: string;
};