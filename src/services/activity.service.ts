import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database.types";

type Supabase = SupabaseClient<Database>;

export async function logActivity({
  supabase,
  ticketId,
  userId,
  action,
  details,
  actionByName,
}: {
  supabase: Supabase;
  ticketId: string;
  userId: string;
  action: string;
  details: string;
  actionByName: string;
}) {
  const { error } = await supabase.from("ticket_activity").insert({
    ticket_id: ticketId,
    user_id: userId,
    action: action,
    details: details,
    action_by_name: actionByName,
  });

  if (error) {
    console.error("Error logging activity:", error);
    // Depending on requirements, we might want to throw or return the error.
    // We'll return it for now.
    return { error: error.message };
  }
  return { error: null };
}
