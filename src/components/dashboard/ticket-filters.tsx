"use client";

import { useCallback, useRef } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

type Developer = {
  id: string;
  full_name: string | null;
  email: string | null;
  role: string | null;
};

export function TicketFilters({ developers }: { developers: Developer[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(name, value);
      } else {
        params.delete(name);
      }
      return params.toString();
    },
    [searchParams]
  );

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    
    timeoutRef.current = setTimeout(() => {
      router.push(pathname + "?" + createQueryString("search", value), { scroll: false });
    }, 300);
  };

  const handlePriorityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    router.push(pathname + "?" + createQueryString("priority", value === "all" ? "" : value), { scroll: false });
  };

  const handleDeveloperChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    router.push(pathname + "?" + createQueryString("developer", value === "all" ? "" : value), { scroll: false });
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-card p-4 rounded-xl border">
      <div className="relative w-full sm:max-w-sm">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search by title or number..."
          className="w-full bg-background pl-8"
          defaultValue={searchParams.get("search")?.toString()}
          onChange={handleSearchChange}
        />
      </div>
      <div className="flex items-center gap-2 w-full sm:w-auto">
        <select 
          value={searchParams.get("priority")?.toString() || "all"} 
          onChange={handlePriorityChange}
          className="flex h-9 w-full sm:w-[150px] items-center justify-between rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
        >
          <option value="all">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <select 
          value={searchParams.get("developer")?.toString() || "all"} 
          onChange={handleDeveloperChange}
          className="flex h-9 w-full sm:w-[180px] items-center justify-between rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
        >
          <option value="all">All Developers</option>
          {developers.map(dev => (
            <option key={dev.id} value={dev.id}>
              {dev.full_name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
