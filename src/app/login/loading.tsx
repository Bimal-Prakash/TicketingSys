import { AuthShell } from "@/components/auth/auth-shell";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function LoginLoading() {
  return (
    <AuthShell>
      <Card>
        <CardHeader>
          <div className="bg-muted h-8 w-32 animate-pulse rounded-md" />
          <div className="bg-muted h-4 w-64 animate-pulse rounded-md" />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-muted h-10 animate-pulse rounded-lg" />
          <div className="bg-muted h-10 animate-pulse rounded-lg" />
          <div className="bg-muted h-10 animate-pulse rounded-lg" />
        </CardContent>
      </Card>
    </AuthShell>
  );
}
