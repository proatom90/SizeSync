import { createBrowserClient } from "@supabase/ssr";
import type { Session, SupabaseClient } from "@supabase/supabase-js";
import type { ProfileRow, ProfileValues } from "./model";

export function createProfileClient(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Profile storage is not configured yet.");
  return createBrowserClient(url, key);
}

const columns = "height_cm,chest_cm,waist_cm,hips_cm,shoulder_cm,inseam_cm,fit_preference";

// The application session integration supplies the session. The form never accepts an ID.
export function createProfileStore(client: SupabaseClient, session: Session) {
  const userId = session.user.id;
  return {
    async load(): Promise<ProfileRow | null> {
      const { data, error } = await client.from("body_profiles").select(columns).eq("user_id", userId).maybeSingle();
      if (error) throw new Error("We couldn’t load your profile. Please try again.");
      return data as ProfileRow | null;
    },
    async save(values: ProfileValues): Promise<void> {
      const { error } = await client.from("body_profiles").upsert(
        { ...values, user_id: userId, updated_at: new Date().toISOString() },
        { onConflict: "user_id" }
      );
      if (error) throw new Error("We couldn’t save your profile. Please try again.");
    }
  };
}
