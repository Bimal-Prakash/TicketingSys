import { BarChart3, LayoutDashboard, PlusCircle, Settings, ListChecks } from "lucide-react";
import type { ReactNode } from "react";

import { LogoutButton } from "@/components/layout/logout-button";

type DashboardShellProps = {
  userEmail: string;
  children: ReactNode;
};

import Link from "next/link";

const navigation = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
  },
  {
    label: "Raise Ticket",
    icon: PlusCircle,
    href: "/tickets/new",
  },
  {
    label: "Tickets",
    icon: ListChecks,
    href: "/tickets",
  },
  {
    label: "Settings",
    icon: Settings,
    href: "#", // Future
  }
] as const;

export function DashboardShell({ userEmail, children }: DashboardShellProps) {
  return (
    <div className="bg-muted/30 min-h-screen lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="bg-background hidden border-r lg:block">
        <div className="flex h-full min-h-screen flex-col">
          <div className="border-b px-6 py-5">
            <div className="flex items-center gap-2">
              <div className="bg-primary text-primary-foreground flex size-9 items-center justify-center rounded-lg">
                <BarChart3 className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-semibold">TicketingSys</p>
                <p className="text-muted-foreground text-xs">Internal TMS</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 space-y-1 px-3 py-4">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="bg-muted text-foreground flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
              >
                <item.icon className="size-4" aria-hidden="true" />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="bg-background sticky top-0 z-10 border-b">
          <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
            <div className="min-w-0">
              <p className="text-muted-foreground text-sm">Dashboard</p>
              <h1 className="truncate text-xl font-semibold">
                Ticket Overview
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-muted-foreground hidden max-w-52 truncate text-sm sm:block">
                {userEmail}
              </p>
              <LogoutButton />
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
