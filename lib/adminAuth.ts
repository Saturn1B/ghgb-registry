import { supabase } from "@/lib/supabaseClient";

export async function getCurrentUserProfile() {
  const { data: userData, error: userError } = await supabase.auth.getUser();

  if (userError || !userData.user) {
    return null;
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, email, display_name, role")
    .eq("id", userData.user.id)
    .single();

  if (profileError) {
    console.error("Could not load profile", profileError);
    return null;
  }

  return profile;
}

export async function isCurrentUserAdmin() {
  const profile = await getCurrentUserProfile();
  return profile?.role === "admin";
}