import type { SupabaseClient } from "@supabase/supabase-js";

import type { SignupInput } from "@/schemas/auth.schema";
import type { Database } from "@/types/database.types";

type Supabase = SupabaseClient<Database>;

export async function createProfile(
  supabase: Supabase,
  userId: string,
  input: SignupInput,
) {
  return supabase.from("profiles").insert({
    id: userId,
    username: input.username,
    full_name: input.fullName,
    email: input.email,
    role: "developer",
  });
}

export async function getDevelopers() {
  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, email, role")
    .order("full_name", { ascending: true });

  if (error) {
    return { data: null, error: error.message };
  }

  return { data, error: null };
}
