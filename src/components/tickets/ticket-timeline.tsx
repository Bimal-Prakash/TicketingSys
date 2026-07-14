import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Clock, PlusCircle } from "lucide-react";

type ActivityData = {
  id: string;
  action: string | null;
  action_by_name: string | null;
  details: string | null;
  created_at: string | null;
};

export function TicketTimeline({ activities }: { activities: ActivityData[] }) {
  // Newest event last => sort ascending or reverse if it's descending
  const sortedActivities = [...activities].sort((a, b) => {
    const timeA = a.created_at ? new Date(a.created_at).getTime() : 0;
    const timeB = b.created_at ? new Date(b.created_at).getTime() : 0;
    return timeA - timeB;
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Activity Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6 pl-4 border-l-2 border-muted ml-2">
          {sortedActivities.map((activity) => {
            let Icon = Clock;
            let iconColor = "text-muted-foreground bg-background";
            
            if (activity.action?.includes("Created")) {
              Icon = PlusCircle;
              iconColor = "text-green-500 bg-background";
            } else if (activity.action?.includes("Accepted") || activity.action?.includes("In Progress")) {
              Icon = Clock;
              iconColor = "text-blue-500 bg-background";
            } else if (activity.action?.includes("Completed") || activity.action?.includes("Closed")) {
              Icon = CheckCircle2;
              iconColor = "text-purple-500 bg-background";
            }

            return (
              <div key={activity.id} className="relative">
                <div className={`absolute -left-[30px] rounded-full p-1 ${iconColor}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-medium">
                    {activity.action}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground">
                      {activity.action_by_name || "Unknown"}
                    </span>
                    <span className="text-muted-foreground text-xs">•</span>
                    <span className="text-xs text-muted-foreground">
                      {activity.created_at ? format(new Date(activity.created_at), "MMM d, yyyy h:mm a") : ""}
                    </span>
                  </div>
                  {activity.details && (
                    <p className="text-xs text-muted-foreground mt-2 bg-muted/50 p-2 rounded">
                      {activity.details}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
          
          {sortedActivities.length === 0 && (
            <p className="text-sm text-muted-foreground">No activity recorded.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
