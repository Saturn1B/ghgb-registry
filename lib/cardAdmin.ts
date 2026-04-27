import { supabase } from "@/lib/supabaseClient";
import type { CardType, SocialType } from "@/lib/types";

export type AdminCardPayload = {
  creatorMode: "existing" | "new";
  existingCreatorId: string;
  creatorName: string;
  socialType: SocialType;
  socialUrl: string;
  title: string;
  cardNumber: string;
  type: CardType;
  bio: string;
  frontFile: File | null;
  backFile: File | null;
};

async function uploadCardImage(file: File, side: "front" | "back") {
  const extension = file.name.split(".").pop() || "jpg";
  const path = `${side}/${crypto.randomUUID()}.${extension}`;

  const { error } = await supabase.storage
    .from("card-images")
    .upload(path, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });

  if (error) throw error;

  const { data } = supabase.storage.from("card-images").getPublicUrl(path);

  return data.publicUrl;
}

export async function createCreatorAndCard(payload: AdminCardPayload) {
  let creatorId = payload.existingCreatorId;

  if (payload.creatorMode === "new") {
    const { data: creator, error: creatorError } = await supabase
      .from("creators")
      .insert({
        display_name: payload.creatorName,
        social_type: payload.socialType,
        social_url: payload.socialUrl,
      })
      .select("id")
      .single();

    if (creatorError) throw creatorError;

    creatorId = creator.id;
  }

  const frontImageUrl = payload.frontFile
    ? await uploadCardImage(payload.frontFile, "front")
    : null;

  const backImageUrl = payload.backFile
    ? await uploadCardImage(payload.backFile, "back")
    : null;

  const { error: cardError } = await supabase.from("cards").insert({
    creator_id: creatorId,
    title: payload.title,
    card_number: payload.cardNumber,
    type: payload.type,
    bio: payload.bio,
    front_image_url: frontImageUrl,
    back_image_url: backImageUrl,
  });

  if (cardError) throw cardError;
}