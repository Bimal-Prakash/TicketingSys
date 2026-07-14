"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { DashboardTabs } from "@/components/dashboard/dashboard-tabs";
import { TicketFilters } from "@/components/dashboard/ticket-filters";
import { TicketList } from "@/components/tickets/ticket-list";
import type { ActiveTab, TicketCounts } from "@/types/ticket.types";

type TicketsClientProps = {
  initialTab: ActiveTab;
  tickets: Record<string, unknown>[];
  counts: TicketCounts;
  developers: { id: string; full_name: string | null; email: string | null; role: string | null }[];
  currentUserId: string;
};

export function TicketsClient({
  initialTab,
  tickets,
  counts,
  developers,
  currentUserId,
}: TicketsClientProps) {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<ActiveTab>(initialTab);

  // We still use searchParams from URL to filter (search, priority, developer)
  // But we manage the tab locally for instant switching
  const search = searchParams.get("search") || undefined;
  const priority = searchParams.get("priority") || undefined;
  const developer = searchParams.get("developer") || undefined;

  const handleTabChange = (tab: ActiveTab) => {
    setActiveTab(tab);
    // Optionally update the URL without refreshing the page data
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", encodeURIComponent(tab));
    // shallow routing to avoid server trip
    window.history.pushState(null, "", `/tickets?${params.toString()}`);
  };

  // Client-side filtering of the `tickets` array
  const filteredTickets = tickets.filter((ticket) => {
    // 1. Filter by status / My Tickets
    if (activeTab === "My Tickets") {
      if (ticket.assigned_to !== currentUserId) return false;
    } else {
      if (ticket.status !== activeTab) return false;
    }

    // 2. Filter by search query
    if (search) {
      const lowerSearch = search.toLowerCase();
      const titleMatch = (ticket.title as string)?.toLowerCase().includes(lowerSearch);
      const noMatch = (ticket.ticket_no as string)?.toLowerCase().includes(lowerSearch);
      if (!titleMatch && !noMatch) return false;
    }

    // 3. Filter by priority
    if (priority && ticket.priority !== priority) return false;

    // 4. Filter by developer
    if (developer && ticket.assigned_to !== developer) return false;

    return true;
  });

  return (
    <DashboardTabs activeTab={activeTab} counts={counts} onTabChange={handleTabChange}>
      <div className="space-y-4">
        <TicketFilters developers={developers} />
        <TicketList status={activeTab} tickets={filteredTickets} />
      </div>
    </DashboardTabs>
  );
}
