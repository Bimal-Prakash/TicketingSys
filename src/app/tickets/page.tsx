import { redirect } from "next/navigation";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Plus } from "lucide-react";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { DashboardTabs } from "@/components/dashboard/dashboard-tabs";
import { TicketFilters } from "@/components/dashboard/ticket-filters";
import { TicketList } from "@/components/tickets/ticket-list";
import { getCurrentUser } from "@/services/auth.service";
import { getTicketCounts } from "@/services/ticket.service";
import { getDevelopers } from "@/services/profile.service";
import { ExportButtons } from "@/components/dashboard/export-buttons";
import { ticketStatuses, type ActiveTab } from "@/types/ticket.types";

type TicketsPageProps = {
  searchParams: Promise<{
    tab?: string;
    search?: string;
    priority?: string;
    developer?: string;
  }>;
};

function isTicketStatus(status: string | undefined): status is ActiveTab {
  return ticketStatuses.some((ticketStatus) => ticketStatus === status) || status === "My Tickets";
}

function parseTab(tab: string | undefined): ActiveTab {
  const decodedTab = tab ? decodeURIComponent(tab) : undefined;
  if (isTicketStatus(decodedTab)) {
    return decodedTab;
  }
  return "Open";
}

export default async function TicketsPage({
  searchParams,
}: TicketsPageProps) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const [params, ticketCounts, developersRes] = await Promise.all([
    searchParams,
    getTicketCounts(),
    getDevelopers(),
  ]);

  if (ticketCounts.error || !ticketCounts.data) {
    throw new Error(ticketCounts.error ?? "Unable to load ticket counts.");
  }

  const counts = ticketCounts.data;
  const activeTab = parseTab(params.tab);
  const developers = developersRes.data || [];

  return (
    <DashboardShell userEmail={user.email ?? "Authenticated user"}>
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight">Tickets</h1>
          <div className="flex items-center gap-2">
            <Link href="/tickets/new" className={buttonVariants()}>
              <Plus className="mr-2 h-4 w-4" /> Raise Ticket
            </Link>
            <ExportButtons />
          </div>
        </div>
        <DashboardTabs activeTab={activeTab} counts={counts}>
          <div className="space-y-4">
            <TicketFilters developers={developers} />
            <TicketList 
              status={activeTab} 
              search={params.search} 
              priority={params.priority} 
              developer={params.developer}
              userId={user.id}
            />
          </div>
        </DashboardTabs>
      </div>
    </DashboardShell>
  );
}
