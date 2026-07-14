import Link from "next/link";
import { cn } from "@/lib/utils";
import type { TicketCounts, TicketStatus } from "@/types/ticket.types";

type StatusTabsProps = {
  activeStatus: TicketStatus;
  counts: TicketCounts;
  children?: React.ReactNode;
};

const tabs: Array<{
  label: TicketStatus;
  countKey: keyof Pick<TicketCounts, "open" | "inProgress" | "closed">;
}> = [
  { label: "Open", countKey: "open" },
  { label: "In Progress", countKey: "inProgress" },
  { label: "Closed", countKey: "closed" },
];

export function StatusTabs({ activeStatus, counts, children }: StatusTabsProps) {
  return (
    <section className="space-y-4">
      <div className="border-b">
        <div className="flex gap-2 overflow-x-auto">
          {tabs.map((tab) => {
            const isActive = tab.label === activeStatus;

            return (
              <Link
                key={tab.label}
                href={`/dashboard?status=${encodeURIComponent(tab.label)}`}
                className={cn(
                  "flex shrink-0 items-center gap-2 border-b-2 px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {tab.label}
                <span className="bg-muted text-muted-foreground rounded-md px-1.5 py-0.5 text-xs">
                  {counts[tab.countKey]}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
      {children}
    </section>
  );
}

