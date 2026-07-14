import { createClient } from "@/lib/supabase/server";

export async function getAllTicketsExport() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tickets")
    .select(`
      id,
      ticket_no,
      title,
      description,
      priority,
      status,
      created_at,
      accepted_at,
      completed_at,
      due_date,
      estimated_hours,
      profiles:created_by (full_name, email),
      assignee:assigned_to (full_name, email)
    `)
    .order("created_at", { ascending: false });

  if (error) return { data: null, error: error.message };
  return { data, error: null };
}

export async function getAllCompletionLogsExport() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("completion_logs")
    .select(`
      id,
      ticket_id,
      comment,
      github_commit,
      github_pr,
      hours_taken,
      attachment_url,
      created_at,
      completed_at,
      profiles:completed_by (full_name, email),
      tickets (ticket_no, title)
    `)
    .order("created_at", { ascending: false });

  if (error) return { data: null, error: error.message };
  return { data, error: null };
}

export async function getAllActivityLogsExport() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("ticket_activity")
    .select(`
      id,
      ticket_id,
      action,
      user_id,
      action_by_name,
      details,
      created_at,
      tickets (ticket_no, title)
    `)
    .order("created_at", { ascending: false });

  if (error) return { data: null, error: error.message };
  return { data, error: null };
}
