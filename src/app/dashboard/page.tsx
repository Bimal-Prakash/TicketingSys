import { redirect } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Clock3, ListChecks, Ticket } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { EmptyState } from "@/components/dashboard/empty-state";
import { StatCard } from "@/components/dashboard/stat-card";
import { getCurrentUser } from "@/services/auth.service";
import { getTicketCounts } from "@/services/ticket.service";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const ticketCounts = await getTicketCounts();

  if (ticketCounts.error || !ticketCounts.data) {
    throw new Error(ticketCounts.error ?? "Unable to load ticket counts.");
  }

  const counts = ticketCounts.data;

  return (
    <DashboardShell userEmail={user.email ?? "Authenticated user"}>
      <div className="mx-auto max-w-7xl space-y-6">
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Open Tickets" value={counts.open} icon={Ticket} />
          <StatCard
            title="In Progress"
            value={counts.inProgress}
            icon={Clock3}
          />
          <StatCard title="Closed" value={counts.closed} icon={CheckCircle2} />
          <StatCard title="Total Tickets" value={counts.total} icon={ListChecks} />
        </section>

        {counts.total === 0 ? (
          <EmptyState
            title="No tickets yet"
            description="Start by creating a new ticket."
            action={
              <Link href="/tickets/new" className={buttonVariants()}>Raise Ticket</Link>
            }
          />
        ) : (
          <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
            <h2 className="font-semibold mb-4">Quick Links</h2>
            <div className="flex gap-4">
              <Link href="/tickets" className={buttonVariants({ variant: "outline" })}>
                View All Tickets
              </Link>
              <Link href="/tickets/new" className={buttonVariants({ variant: "default" })}>
                Raise New Ticket
              </Link>
            </div>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
