import { notFound, redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { TicketDetails } from "@/components/tickets/ticket-details";
import { CompletionLog } from "@/components/tickets/completion-log";
import { TicketTimeline } from "@/components/tickets/ticket-timeline";
import { getCurrentUser } from "@/services/auth.service";
import {
  getTicketById,
  getTicketCompletionLog,
  getTicketActivity,
} from "@/services/ticket.service";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default async function TicketPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const { id } = await params;

  const [ticketRes, completionLogRes, activityRes] = await Promise.all([
    getTicketById(id),
    getTicketCompletionLog(id),
    getTicketActivity(id),
  ]);

  const ticket = ticketRes.data;

  if (!ticket || ticketRes.error) {
    notFound();
  }

  const completionLog = completionLogRes.data;
  const activities = activityRes.data || [];

  return (
    <DashboardShell userEmail={user.email ?? "Authenticated user"}>
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className={buttonVariants({ variant: "ghost", size: "sm", className: "gap-2" })}>
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6">
            <TicketDetails ticket={ticket} />
            {ticket.status === "Closed" && completionLog && (
              <CompletionLog log={completionLog} />
            )}
          </div>
          <div className="space-y-6">
            <TicketTimeline activities={activities} />
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
