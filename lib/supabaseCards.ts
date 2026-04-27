import { supabase } from "@/lib/supabaseClient";
import type { EnrichedCard } from "@/lib/types";

export async function getCardsFromSupabase(): Promise<EnrichedCard[]> {
  const { data, error } = await supabase
    .from("cards")
    .select(`
      id,
      creator_id,
      title,
      card_number,
      type,
      bio,
      front_image_url,
      back_image_url,
      creators (
        id,
        display_name,
        social_type,
        social_url
      )
    `)
    .order("card_number", { ascending: true });

  if (error) {
    throw error;
  }

  return (data ?? []).map((item: any) => ({
    id: item.id,
    creatorId: item.creator_id,
    title: item.title,
    cardNumber: item.card_number,
    type: item.type,
    bio: item.bio ?? "",
    hasCard: false,
    frontImage: item.front_image_url ?? "/assets/card-front.jpg",
    backImage: item.back_image_url ?? "/assets/card-back.jpg",
    creator: {
      id: item.creators.id,
      displayName: item.creators.display_name,
      socialType: item.creators.social_type,
      socialUrl: item.creators.social_url ?? "",
    },
    name: item.title,
  }));
}