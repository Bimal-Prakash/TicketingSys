import { format } from "date-fns";
import { getTicketsByStatus } from "@/services/ticket.service";
import type { ActiveTab } from "@/types/ticket.types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { AcceptTicketButton } from "./accept-ticket-button";
import { CompleteTicketDialog } from "./complete-ticket-dialog";
import Link from "next/link";

export async function TicketList({ 
  status,
  search,
  priority,
  developer,
  userId
}: { 
  status: ActiveTab;
  search?: string;
  priority?: string;
  developer?: string;
  userId?: string;
}) {
  const { data: ticketsData, error } = await getTicketsByStatus(status, { search, priority, developer, userId });

  if (error || !ticketsData) {
    return <div className="text-destructive p-4">Failed to load tickets.</div>;
  }

  const tickets = ticketsData as unknown as Record<string, unknown>[];

  if (tickets.length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <h2 className="font-semibold">No {status} tickets</h2>
          <p className="text-muted-foreground mt-2 text-sm">
            Tickets with this status and filter criteria will appear here after they are created or updated.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tickets.map((ticket) => {
        const profiles = ticket.profiles as { full_name: string | null } | null | undefined;
        const creator = profiles?.full_name || "Unknown";
        
        const assigneeProfile = ticket.assignee as { full_name: string | null } | null | undefined;
        const assignee = assigneeProfile?.full_name || "Unassigned";

        const rawCompletionLog = Array.isArray(ticket.completion_logs) ? ticket.completion_logs[0] : ticket.completion_logs;
        const completionLog = rawCompletionLog as { hours_taken: number | null, profiles?: { full_name: string | null } | null } | null | undefined;
        
        const hours = completionLog?.hours_taken;

        return (
          <Card key={ticket.id as string} className="relative flex flex-col h-full transition-colors hover:bg-accent/50 group">
            <Link href={`/tickets/${ticket.id}`} className="absolute inset-0 z-0">
              <span className="sr-only">View {ticket.ticket_no as string}</span>
            </Link>
            
            <CardHeader className="pb-3 relative z-10 pointer-events-none">
                <span className="text-xs font-medium text-muted-foreground block mb-1">
                  {ticket.ticket_no as string}
                </span>
                <CardTitle className="text-lg">
                  {ticket.title as string}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow pb-3 text-sm relative z-10 pointer-events-none">
                <div className="flex items-center gap-2 mb-4">
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                      ticket.priority === "High"
                        ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                        : ticket.priority === "Medium"
                        ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300"
                        : "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                    }`}
                  >
                    {ticket.priority === "High" ? "🔴 " : ticket.priority === "Medium" ? "🟡 " : "🟢 "}
                    {ticket.priority as string}
                  </span>
                  
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                      ticket.status === "Open"
                        ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                        : ticket.status === "In Progress"
                        ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300"
                        : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
                    }`}
                  >
                    {ticket.status === "Open" ? "🟢 " : ticket.status === "In Progress" ? "🟡 " : "⚫ "}
                    {ticket.status as string}
                  </span>
                </div>

                <div className="space-y-3 text-xs text-muted-foreground">
                  <div>
                    <span className="block font-medium mb-0.5">Raised by:</span>
                    <span className="text-foreground">{creator}</span>
                  </div>
                  <div>
                    <span className="block font-medium mb-0.5">Assigned to:</span>
                    <span className="text-foreground">{assignee}</span>
                  </div>
                  <div>
                    <span className="block font-medium mb-0.5">Created:</span>
                    <span className="text-foreground">
                      {ticket.created_at ? format(new Date(ticket.created_at as string), "d MMM yyyy • p") : "N/A"}
                    </span>
                  </div>
                  
                  {Boolean(ticket.accepted_at) && (
                    <div>
                      <span className="block font-medium mb-0.5">Accepted:</span>
                      <span className="text-foreground">
                        {format(new Date(ticket.accepted_at as string), "d MMM yyyy • p")}
                      </span>
                    </div>
                  )}

                  {ticket.status === "Closed" && Boolean(ticket.completed_at) && (
                    <div>
                      <span className="block font-medium mb-0.5">Completed:</span>
                      <span className="text-foreground">
                        {format(new Date(ticket.completed_at as string), "d MMM yyyy • p")}
                      </span>
                    </div>
                  )}

                  {ticket.status === "Closed" && hours && (
                    <div>
                      <span className="block font-medium mb-0.5">Hours Taken:</span>
                      <span className="text-foreground">{hours}h</span>
                    </div>
                  )}
                </div>
              </CardContent>
              {(ticket.status === "Open" || ticket.status === "In Progress") && (
                <CardFooter className="pt-3 border-t bg-muted/20 relative z-10">
                  <div className="w-full">
                    {ticket.status === "Open" && <AcceptTicketButton ticketId={ticket.id as string} />}
                    {ticket.status === "In Progress" && <CompleteTicketDialog ticketId={ticket.id as string} />}
                  </div>
                </CardFooter>
              )}
            </Card>
        );
      })}
    </div>
  );
}
