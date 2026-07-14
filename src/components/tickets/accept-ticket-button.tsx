"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { acceptTicketAction } from "@/actions/ticket.actions";
import { Button } from "@/components/ui/button";

export function AcceptTicketButton({ ticketId }: { ticketId: string }) {
  const [isPending, startTransition] = useTransition();

  const handleAccept = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    startTransition(async () => {
      const result = await acceptTicketAction(ticketId);
      if (result?.error) {
        if (result.error.includes("already been accepted")) {
          toast.warning("⚠️ This ticket has already been accepted by another developer.");
        } else {
          toast.error(result.error);
        }
      } else {
        toast.success("✅ Ticket accepted successfully.");
      }
    });
  };

  return (
    <Button onClick={handleAccept} disabled={isPending} size="sm" className="w-full">
      {isPending ? "Accepting..." : "Accept Ticket"}
    </Button>
  );
}
