export default function TicketsLoading() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="h-9 w-32 bg-muted rounded-md" />
        <div className="flex items-center gap-2">
          <div className="h-10 w-32 bg-muted rounded-md" />
          <div className="h-10 w-24 bg-muted rounded-md" />
        </div>
      </div>
      
      <div className="space-y-4">
        {/* Tabs and filters skeleton */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="flex gap-2">
             <div className="h-10 w-20 bg-muted rounded-md" />
             <div className="h-10 w-20 bg-muted rounded-md" />
             <div className="h-10 w-20 bg-muted rounded-md" />
          </div>
          <div className="flex gap-2">
             <div className="h-10 w-64 bg-muted rounded-md" />
             <div className="h-10 w-32 bg-muted rounded-md" />
          </div>
        </div>
        
        {/* Table skeleton */}
        <div className="rounded-md border bg-card">
          <div className="border-b px-4 py-3">
             <div className="h-6 w-full bg-muted rounded-md" />
          </div>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="border-b px-4 py-4 flex justify-between">
              <div className="h-5 w-1/4 bg-muted rounded-md" />
              <div className="h-5 w-1/4 bg-muted rounded-md" />
              <div className="h-5 w-1/6 bg-muted rounded-md" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
