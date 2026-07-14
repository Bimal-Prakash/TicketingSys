import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

type CompletionLogData = {
  comment: string | null;
  hours_taken: number | null;
  github_commit: string | null;
  github_pr: string | null;
  attachment_url: string | null;
  profiles?: { full_name: string | null } | null;
};

export function CompletionLog({ log }: { log: CompletionLogData }) {
  const completer = log.profiles?.full_name || "Unknown";

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Completion Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {log.comment && (
          <div>
            <span className="text-sm font-medium text-muted-foreground block mb-1">Developer Comment</span>
            <div className="bg-muted/30 p-3 rounded-md text-sm border">
              {log.comment}
            </div>
          </div>
        )}
        
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <span className="text-sm font-medium text-muted-foreground block mb-1">Completed By</span>
            <span className="text-sm">{completer}</span>
          </div>
          
          {log.hours_taken && (
            <div>
              <span className="text-sm font-medium text-muted-foreground block mb-1">Hours Taken</span>
              <span className="text-sm">{log.hours_taken} hours</span>
            </div>
          )}
          
          {log.github_commit && (
            <div>
              <span className="text-sm font-medium text-muted-foreground block mb-1">GitHub Commit</span>
              <Link 
                href={log.github_commit} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline flex items-center gap-1"
              >
                View Commit <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          )}
          
          {log.github_pr && (
            <div>
              <span className="text-sm font-medium text-muted-foreground block mb-1">GitHub PR</span>
              <Link 
                href={log.github_pr} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline flex items-center gap-1"
              >
                View Pull Request <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          )}
          
          {log.attachment_url && (
            <div>
              <span className="text-sm font-medium text-muted-foreground block mb-1">Attachment</span>
              <Link 
                href={log.attachment_url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline flex items-center gap-1"
              >
                View Attachment <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
