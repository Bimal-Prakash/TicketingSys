import { z } from "zod";
import { ticketPriorities } from "@/types/ticket.types";

export const createTicketSchema = z.object({
  title: z.string().min(1, "Title is required").max(100, "Title is too long"),
  description: z.string().min(1, "Description is required"),
  priority: z.enum(ticketPriorities),
  due_date: z.string().min(1, "Due Date is required"),
  estimated_hours: z.number().min(0, "Hours must be positive").max(1000, "Hours too high"),
});

export type CreateTicketInput = z.infer<typeof createTicketSchema>;

export const completeTicketSchema = z.object({
  comment: z.string().min(1, "Comment is required"),
  github_commit: z.string().optional(),
  github_pr: z.string().optional(),
  hours_taken: z.number().min(0, "Hours must be positive").optional(),
  attachment_url: z.string().url("Must be a valid URL").optional().or(z.literal("")),
}).refine((data) => {
  return (data.github_commit && data.github_commit.length > 0) || (data.github_pr && data.github_pr.length > 0);
}, {
  message: "Either Github Commit or Github PR is required",
  path: ["github_commit"],
});

export type CompleteTicketInput = z.infer<typeof completeTicketSchema>;
