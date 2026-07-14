export const ticketStatuses = ["Open", "In Progress", "Closed"] as const;
export type TicketStatus = (typeof ticketStatuses)[number];
export type ActiveTab = TicketStatus | "My Tickets";

export const ticketPriorities = ["Low", "Medium", "High"] as const;
export type TicketPriority = (typeof ticketPriorities)[number];

export type TicketCounts = {
  open: number;
  inProgress: number;
  closed: number;
  total: number;
};
