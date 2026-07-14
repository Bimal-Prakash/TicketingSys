import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function TicketDetails({ ticket }: { ticket: Record<string, unknown> }) {
  const profiles = ticket.profiles as { full_name: string | null } | null | undefined;
  const assigneeData = ticket.assignee as { full_name: string | null } | null | undefined;
  
  const creator = profiles?.full_name || "Unknown";
  const assignee = assigneeData?.full_name || "Unassigned";

  const ticketNo = (ticket.ticket_no as string) || "";
  const status = (ticket.status as string) || "Open";
  const priority = (ticket.priority as string) || "Low";
  const title = (ticket.title as string) || "";
  const description = (ticket.description as string) || "";
  const createdAt = ticket.created_at as string | null;
  const completedAt = ticket.completed_at as string | null;

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-muted-foreground">
            {ticketNo}
          </span>
          <div className="flex gap-2">
            <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
              {status}
            </span>
            <span 
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                priority === "High" ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300" :
                priority === "Medium" ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300" : 
                "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
              }`}
            >
              {priority}
            </span>
          </div>
        </div>
        <CardTitle className="text-2xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="bg-muted/50 p-4 rounded-lg text-sm text-foreground whitespace-pre-wrap">
          {description}
        </div>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground block mb-1">Created By</span>
            <span className="font-medium">{creator}</span>
          </div>
          <div>
            <span className="text-muted-foreground block mb-1">Assigned To</span>
            <span className="font-medium">{assignee}</span>
          </div>
          <div>
            <span className="text-muted-foreground block mb-1">Created Date</span>
            <span className="font-medium">
              {createdAt ? format(new Date(createdAt), "PPP p") : "N/A"}
            </span>
          </div>
          {completedAt && (
            <div>
              <span className="text-muted-foreground block mb-1">Completed Date</span>
              <span className="font-medium">
                {format(new Date(completedAt), "PPP p")}
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
