import { supabase } from "@/lib/supabaseClient";

export type UserCardStatus = "received" | "missing" | "wanted";

export async function getUserCards(userId: string) {
  const { data, error } = await supabase
    .from("user_cards")
    .select("card_id, status")
    .eq("user_id", userId);

  if (error) throw error;

  return data ?? [];
}

export async function setUserCardStatus(
  userId: string,
  cardId: string,
  status: UserCardStatus
) {
  const { error } = await supabase.from("user_cards").upsert(
    {
      user_id: userId,
      card_id: cardId,
      status,
      updated_at: new Date().toISOString(),
    },
    {
      onConflict: "user_id,card_id",
    }
  );

  if (error) throw error;
}