import { redirect } from "next/navigation";
import { getCurrentUser } from "@/services/auth.service";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { CreateTicketForm } from "@/components/tickets/create-ticket-form";

export const metadata = {
  title: "Raise Ticket",
  description: "Create a new ticket",
};

export default async function CreateTicketPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <DashboardShell userEmail={user.email ?? "Authenticated user"}>
      <div className="mx-auto max-w-2xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Raise Ticket</h1>
          <p className="text-muted-foreground">
            Fill in the details below to raise a new ticket.
          </p>
        </div>
        <CreateTicketForm />
      </div>
    </DashboardShell>
  );
}
