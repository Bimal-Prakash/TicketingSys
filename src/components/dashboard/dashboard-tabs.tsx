"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ReactNode } from "react";
import type { ActiveTab, TicketCounts } from "@/types/ticket.types";

type DashboardTabsProps = {
  activeTab: ActiveTab;
  counts: TicketCounts;
  children: ReactNode;
};

export function DashboardTabs({ activeTab, counts, children }: DashboardTabsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleTabChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", encodeURIComponent(value));
    
    // Default route for tabs is now /tickets
    router.push(`/tickets?${params.toString()}`);
  };

  return (
    <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-4">
      <div className="border-b">
        <TabsList className="w-full justify-start rounded-none border-b-0 bg-transparent p-0">
          <TabsTrigger
            value="Open"
            className="relative h-9 rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none"
          >
            Open
            <span className="ml-2 rounded-md bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
              {counts.open}
            </span>
          </TabsTrigger>
          <TabsTrigger
            value="In Progress"
            className="relative h-9 rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none"
          >
            In Progress
            <span className="ml-2 rounded-md bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
              {counts.inProgress}
            </span>
          </TabsTrigger>
          <TabsTrigger
            value="Closed"
            className="relative h-9 rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none"
          >
            Closed
            <span className="ml-2 rounded-md bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
              {counts.closed}
            </span>
          </TabsTrigger>
          <TabsTrigger
            value="My Tickets"
            className="relative h-9 rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none"
          >
            My Tickets
          </TabsTrigger>
        </TabsList>
      </div>
      <div className="mt-4">{children}</div>
    </Tabs>
  );
}
