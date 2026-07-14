import type { SupabaseClient } from "@supabase/supabase-js";

import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database.types";
import type { TicketCounts, TicketStatus } from "@/types/ticket.types";

type Supabase = SupabaseClient<Database>;

type CountResult =
  | {
      data: number;
      error: null;
    }
  | {
      data: null;
      error: string;
    };

async function countTicketsByStatus(
  supabase: Supabase,
  status?: TicketStatus,
): Promise<CountResult> {
  let query = supabase
    .from("tickets")
    .select("id", { count: "exact", head: true });

  if (status) {
    query = query.eq("status", status);
  }

  const { count, error } = await query;

  if (error) {
    return {
      data: null,
      error: error.message,
    };
  }

  return {
    data: count ?? 0,
    error: null,
  };
}

export async function getTicketCounts(): Promise<
  | {
      data: TicketCounts;
      error: null;
    }
  | {
      data: null;
      error: string;
    }
> {
  const supabase = await createClient();
  const [open, inProgress, closed, total] = await Promise.all([
    countTicketsByStatus(supabase, "Open"),
    countTicketsByStatus(supabase, "In Progress"),
    countTicketsByStatus(supabase, "Closed"),
    countTicketsByStatus(supabase),
  ]);

  const failedCount = [open, inProgress, closed, total].find(
    (result) => result.error,
  );

  if (failedCount?.error) {
    return {
      data: null,
      error: failedCount.error,
    };
  }

  return {
    data: {
      open: open.data ?? 0,
      inProgress: inProgress.data ?? 0,
      closed: closed.data ?? 0,
      total: total.data ?? 0,
    },
    error: null,
  };
}

export async function createTicket(
  input: import("@/schemas/ticket.schema").CreateTicketInput,
  userId: string,
  userFullName: string
): Promise<{ data: import("@/types/database.types").Database["public"]["Tables"]["tickets"]["Row"] | null; error: string | null }> {
  const supabase = await createClient();

  const { data: latestTicket } = await supabase
    .from("tickets")
    .select("ticket_no")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  let nextNum = 1;
  if (latestTicket?.ticket_no) {
    const match = latestTicket.ticket_no.match(/TKT-(\d+)/);
    if (match) {
      nextNum = parseInt(match[1], 10) + 1;
    }
  }

  const ticketNo = `TKT-${String(nextNum).padStart(3, "0")}`;

  const { data: ticket, error } = await supabase
    .from("tickets")
    .insert({
      ticket_no: ticketNo,
      title: input.title,
      description: input.description,
      priority: input.priority,
      status: "Open",
      created_by: userId,
      due_date: new Date(input.due_date).toISOString(),
      estimated_hours: input.estimated_hours,
    })
    .select()
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  const { logActivity } = await import("./activity.service");
  const { error: activityError } = await logActivity({
    supabase,
    ticketId: ticket.id,
    userId,
    action: "Created Ticket",
    details: `Ticket ${ticketNo} created`,
    actionByName: userFullName,
  });

  if (activityError) {
    // Rollback the ticket creation if activity logging fails
    await supabase.from("tickets").delete().eq("id", ticket.id);
    return { data: null, error: `Failed to log activity. Ticket creation rolled back. Error: ${activityError}` };
  }

  return { data: ticket, error: null };
}

export async function getTicketsByStatus(
  status: import("@/types/ticket.types").ActiveTab,
  filters?: { search?: string; priority?: string; developer?: string; userId?: string }
) {
  const supabase = await createClient();
  let query = supabase
    .from("tickets")
    .select(`
      id,
      ticket_no,
      title,
      description,
      priority,
      status,
      created_by,
      assigned_to,
      created_at,
      accepted_at,
      completed_at,
      profiles:created_by (
        full_name,
        email
      ),
      assignee:assigned_to (
        full_name,
        email
      ),
      completion_logs (
        hours_taken,
        completed_by,
        profiles:completed_by (
          full_name
        )
      )
      )
    `);

  if (status === "My Tickets") {
    if (filters?.userId) {
      query = query.eq("assigned_to", filters.userId);
    }
  } else {
    query = query.eq("status", status);
  }

  query = query.order("created_at", { ascending: false });

  if (filters?.search) {
    // PostgREST syntax for OR conditions
    query = query.or(`title.ilike.%${filters.search}%,ticket_no.ilike.%${filters.search}%`);
  }
  
  if (filters?.priority) {
    query = query.eq("priority", filters.priority);
  }

  if (filters?.developer) {
    query = query.eq("assigned_to", filters.developer);
  }

  const { data, error } = await query;

  if (error) {
    return { data: null, error: error.message };
  }

  return { data, error: null };
}

export async function getAllTickets(
  filters?: { search?: string; priority?: string; developer?: string }
) {
  const supabase = await createClient();
  let query = supabase
    .from("tickets")
    .select(`
      id,
      ticket_no,
      title,
      description,
      priority,
      status,
      created_by,
      assigned_to,
      created_at,
      accepted_at,
      completed_at,
      profiles:created_by (
        full_name,
        email
      ),
      assignee:assigned_to (
        full_name,
        email
      ),
      completion_logs (
        hours_taken,
        completed_by,
        profiles:completed_by (
          full_name
        )
      )
    `)
    .order("created_at", { ascending: false });

  if (filters?.search) {
    query = query.or(`title.ilike.%${filters.search}%,ticket_no.ilike.%${filters.search}%`);
  }
  
  if (filters?.priority) {
    query = query.eq("priority", filters.priority);
  }

  if (filters?.developer) {
    query = query.eq("assigned_to", filters.developer);
  }

  const { data, error } = await query;

  if (error) {
    return { data: null, error: error.message };
  }

  return { data, error: null };
}

export async function getTicketById(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tickets")
    .select(`
      *,
      profiles:created_by (
        full_name,
        email
      ),
      assignee:assigned_to (
        full_name,
        email
      )
    `)
    .eq("id", id)
    .single();

  if (error) {
    return { data: null, error: error.message };
  }
  return { data, error: null };
}

export async function getTicketCompletionLog(ticketId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("completion_logs")
    .select(`
      *,
      profiles:completed_by (
        full_name,
        email
      )
    `)
    .eq("ticket_id", ticketId)
    .maybeSingle();

  if (error) {
    return { data: null, error: error.message };
  }
  return { data, error: null };
}

export async function getTicketActivity(ticketId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("ticket_activity")
    .select("*")
    .eq("ticket_id", ticketId)
    .order("created_at", { ascending: false });

  if (error) {
    return { data: null, error: error.message };
  }
  return { data, error: null };
}

export async function acceptTicket(
  ticketId: string,
  userId: string,
  userFullName: string
): Promise<{ error: string | null }> {
  const supabase = await createClient();

  // Update the ticket
  const { data, error } = await supabase
    .from("tickets")
    .update({
      assigned_to: userId,
      status: "In Progress",
      accepted_at: new Date().toISOString(),
    })
    .eq("id", ticketId)
    .eq("status", "Open")
    .is("assigned_to", null)
    .select();

  if (error) {
    return { error: error.message };
  }

  if (!data || data.length === 0) {
    return { error: "This ticket has already been accepted by another developer." };
  }

  // Log activity
  const { logActivity } = await import("./activity.service");
  const { error: activityError } = await logActivity({
    supabase,
    ticketId,
    userId,
    action: "Accepted Ticket",
    details: "Ticket accepted and assigned",
    actionByName: userFullName,
  });

  if (activityError) {
    return { error: `Failed to log activity: ${activityError}` };
  }

  return { error: null };
}

export async function completeTicket(
  ticketId: string,
  userId: string,
  userFullName: string,
  data: import("@/schemas/ticket.schema").CompleteTicketInput
): Promise<{ error: string | null }> {
  const supabase = await createClient();

  // 1. Update ticket status and completed_at
  const { error: updateError } = await supabase
    .from("tickets")
    .update({
      status: "Closed",
      completed_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", ticketId)
    .eq("status", "In Progress"); // Ensure it's in progress

  if (updateError) {
    return { error: updateError.message };
  }

  // 2. Insert completion log
  const { error: logError } = await supabase.from("completion_logs").insert({
    ticket_id: ticketId,
    completed_by: userId,
    comment: data.comment,
    github_commit: data.github_commit || null,
    github_pr: data.github_pr || null,
    hours_taken: data.hours_taken || null,
    attachment_url: data.attachment_url || null,
  });

  if (logError) {
    return { error: logError.message };
  }

  // 3. Log activity
  const { logActivity } = await import("./activity.service");
  await logActivity({
    supabase,
    ticketId,
    userId,
    action: "Ticket Completed",
    details: `Ticket completed by ${userFullName}`,
    actionByName: userFullName,
  });

  return { error: null };
}
