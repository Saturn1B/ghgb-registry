import { supabase } from "@/lib/supabaseClient";
import type { Creator } from "@/lib/types";

export async function getCreatorsFromSupabase(): Promise<Creator[]> {
  const { data, error } = await supabase
    .from("creators")
    .select("id, display_name, social_type, social_url")
    .order("display_name", { ascending: true });

  if (error) throw error;

  return (data ?? []).map((creator) => ({
    id: creator.id,
    displayName: creator.display_name,
    socialType: creator.social_type,
    socialUrl: creator.social_url ?? "",
  }));
}