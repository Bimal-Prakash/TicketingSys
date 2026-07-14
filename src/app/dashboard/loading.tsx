export default function DashboardLoading() {
  return (
    <main className="bg-muted/30 min-h-screen">
      <div className="border-b bg-background px-4 py-4 sm:px-6 lg:px-8">
        <div className="bg-muted h-6 w-40 animate-pulse rounded-md" />
        <div className="bg-muted mt-2 h-4 w-64 animate-pulse rounded-md" />
      </div>
      <div className="px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="rounded-xl border bg-background p-6 shadow-sm"
            >
              <div className="bg-muted h-4 w-28 animate-pulse rounded-md" />
              <div className="bg-muted mt-5 h-8 w-16 animate-pulse rounded-md" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
