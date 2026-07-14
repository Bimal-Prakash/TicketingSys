"use client";

import { useState } from "react";
import * as XLSX from "xlsx";
import { ChevronDown, Download, FileSpreadsheet } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  fetchTicketsForExportAction,
  fetchCompletionLogsForExportAction,
  fetchActivityLogsForExportAction,
} from "@/app/actions/export.actions";

export function ExportButtons() {
  const [isExporting, setIsExporting] = useState(false);

  const downloadFile = (buffer: BlobPart, filename: string, type: string) => {
    const blob = new Blob([buffer], { type });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const getExportData = async () => {
    setIsExporting(true);
    try {
      const [tickets, completionLogs, activityLogs] = await Promise.all([
        fetchTicketsForExportAction(),
        fetchCompletionLogsForExportAction(),
        fetchActivityLogsForExportAction(),
      ]);

      // Flatten nested properties for flat Excel/CSV structure
      const formattedTickets = (tickets as Record<string, unknown>[])?.map((t) => {
        const profiles = t.profiles as { full_name: string } | null;
        const assignee = t.assignee as { full_name: string } | null;
        return {
          ID: t.id,
          "Ticket Number": t.ticket_no,
          Title: t.title,
          Priority: t.priority,
          Status: t.status,
          "Created By": profiles?.full_name || "",
          "Assigned To": assignee?.full_name || "",
          "Created At": t.created_at ? new Date(t.created_at as string).toLocaleString() : "",
          "Accepted At": t.accepted_at ? new Date(t.accepted_at as string).toLocaleString() : "",
          "Completed At": t.completed_at ? new Date(t.completed_at as string).toLocaleString() : "",
          "Due Date": t.due_date ? new Date(t.due_date as string).toLocaleDateString() : "",
          "Estimated Hours": t.estimated_hours || "",
        };
      }) || [];

      const formattedCompletionLogs = (completionLogs as Record<string, unknown>[])?.map((l) => {
        const ticketsRel = l.tickets as { ticket_no: string; title: string } | null;
        const profilesRel = l.profiles as { full_name: string } | null;
        return {
          ID: l.id,
          "Ticket Number": ticketsRel?.ticket_no || "",
          "Ticket Title": ticketsRel?.title || "",
          Comment: l.comment,
          "GitHub Commit": l.github_commit || "",
          "GitHub PR": l.github_pr || "",
          "Hours Taken": l.hours_taken || "",
          "Attachment URL": l.attachment_url || "",
          "Completed By": profilesRel?.full_name || "",
          "Completed At": l.completed_at ? new Date(l.completed_at as string).toLocaleString() : "",
        };
      }) || [];

      const formattedActivityLogs = (activityLogs as Record<string, unknown>[])?.map((a) => {
        const ticketsRel = a.tickets as { ticket_no: string; title: string } | null;
        return {
          ID: a.id,
          "Ticket Number": ticketsRel?.ticket_no || "",
          "Ticket Title": ticketsRel?.title || "",
          Action: a.action,
          Details: a.details,
          "Action By": a.action_by_name || "",
          "Created At": a.created_at ? new Date(a.created_at as string).toLocaleString() : "",
        };
      }) || [];

      return {
        formattedTickets,
        formattedCompletionLogs,
        formattedActivityLogs,
      };
    } catch (error) {
      console.error("Export failed", error);
      return null;
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportCSV = async () => {
    const data = await getExportData();
    if (!data) return;

    // We'll generate CSV just for Tickets since CSV doesn't support multiple sheets.
    // If we want all three, we generate three CSVs or zip them, but usually users
    // who click Export CSV from a dashboard expect the main table (Tickets).
    // Let's generate a single CSV for tickets, or three separate CSVs.
    // Generating 3 separate CSV files:
    
    const downloadCSV = (rows: Record<string, unknown>[], filename: string) => {
      const ws = XLSX.utils.json_to_sheet(rows);
      const csv = XLSX.utils.sheet_to_csv(ws);
      downloadFile(csv, filename, "text/csv;charset=utf-8;");
    };

    downloadCSV(data.formattedTickets, "Tickets.csv");
    // Little delay to allow multiple downloads
    setTimeout(() => downloadCSV(data.formattedCompletionLogs, "CompletionLogs.csv"), 500);
    setTimeout(() => downloadCSV(data.formattedActivityLogs, "ActivityLogs.csv"), 1000);
  };

  const handleExportExcel = async () => {
    const data = await getExportData();
    if (!data) return;

    const wb = XLSX.utils.book_new();

    const wsTickets = XLSX.utils.json_to_sheet(data.formattedTickets);
    XLSX.utils.book_append_sheet(wb, wsTickets, "Tickets");

    const wsLogs = XLSX.utils.json_to_sheet(data.formattedCompletionLogs);
    XLSX.utils.book_append_sheet(wb, wsLogs, "Completion Logs");

    const wsActivity = XLSX.utils.json_to_sheet(data.formattedActivityLogs);
    XLSX.utils.book_append_sheet(wb, wsActivity, "Activity Logs");

    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    downloadFile(
      excelBuffer,
      "TicketingSys_Export.xlsx",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger 
        className={buttonVariants({ variant: "outline", size: "sm" })} 
        disabled={isExporting}
      >
        <Download className="mr-2 h-4 w-4" />
        {isExporting ? "Exporting..." : "Export"}
        <ChevronDown className="ml-2 h-4 w-4 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={handleExportCSV}>
          <FileSpreadsheet className="mr-2 h-4 w-4" />
          <span>Export CSV</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleExportExcel}>
          <FileSpreadsheet className="mr-2 h-4 w-4" />
          <span>Export Excel</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
