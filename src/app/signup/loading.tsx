import { AuthShell } from "@/components/auth/auth-shell";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function SignupLoading() {
  return (
    <AuthShell>
      <Card>
        <CardHeader>
          <div className="bg-muted h-8 w-44 animate-pulse rounded-md" />
          <div className="bg-muted h-4 w-72 animate-pulse rounded-md" />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="bg-muted h-10 animate-pulse rounded-lg" />
            <div className="bg-muted h-10 animate-pulse rounded-lg" />
          </div>
          <div className="bg-muted h-10 animate-pulse rounded-lg" />
          <div className="bg-muted h-10 animate-pulse rounded-lg" />
          <div className="bg-muted h-10 animate-pulse rounded-lg" />
        </CardContent>
      </Card>
    </AuthShell>
  );
}
