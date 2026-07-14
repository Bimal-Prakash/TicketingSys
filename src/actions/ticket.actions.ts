"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createTicketSchema } from "@/schemas/ticket.schema";
import type { CreateTicketInput } from "@/schemas/ticket.schema";
import { createTicket } from "@/services/ticket.service";

export async function createTicketAction(data: CreateTicketInput) {
  // Validate input
  const result = createTicketSchema.safeParse(data);
  if (!result.success) {
    return { error: result.error.issues[0].message };
  }

  const supabase = await createClient();

  // Get current user
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { error: "Unauthorized" };
  }

  // Get user profile for name
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .single();

  const fullName = profile?.full_name || "Unknown User";

  const { error } = await createTicket(result.data, user.id, fullName);

  if (error) {
    return { error };
  }

  revalidatePath("/dashboard");
  revalidatePath("/tickets");
  redirect("/tickets");
}

export async function acceptTicketAction(ticketId: string) {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { error: "Unauthorized" };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .single();

  const fullName = profile?.full_name || "Unknown User";

  const { error } = await import("@/services/ticket.service").then(m => m.acceptTicket(ticketId, user.id, fullName));

  if (error) {
    return { error };
  }

  revalidatePath("/dashboard");
  revalidatePath("/tickets");
  return { success: true };
}

export async function completeTicketAction(ticketId: string, data: import("@/schemas/ticket.schema").CompleteTicketInput) {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { error: "Unauthorized" };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .single();

  const fullName = profile?.full_name || "Unknown User";

  const { error } = await import("@/services/ticket.service").then(m => 
    m.completeTicket(ticketId, user.id, fullName, data)
  );

  if (error) {
    return { error };
  }

  revalidatePath("/dashboard");
  revalidatePath("/tickets");
  return { success: true };
}

