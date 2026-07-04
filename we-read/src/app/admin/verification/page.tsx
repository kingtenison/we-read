"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { Shield, CheckCircle, XCircle, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";

const requests = [
  {
    id: "1",
    name: "Elena Marchetti",
    email: "elena@example.com",
    documents: 3,
    submitted: "2 days ago",
    status: "pending",
  },
  {
    id: "2",
    name: "James K. Parker",
    email: "james@example.com",
    documents: 2,
    submitted: "5 days ago",
    status: "pending",
  },
  {
    id: "3",
    name: "Aria Chen",
    email: "aria@example.com",
    documents: 1,
    submitted: "1 week ago",
    status: "pending",
  },
];

export default function AdminVerificationPage() {
  const { data: session, status } = useSession();

  if (status === "loading") return null;
  if (!session || (session.user as any)?.role !== "ADMIN") redirect("/");

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Shield className="h-6 w-6 text-weread" />
          <h1 className="text-3xl font-bold tracking-tight">Verification Requests</h1>
        </div>
        <p className="text-muted-foreground">Review author verification documents</p>
      </div>

      <div className="space-y-3">
        {requests.map((req) => (
          <Card key={req.id}>
            <CardContent className="p-5">
              <div className="flex items-center gap-4">
                <Avatar size="md" fallback={req.name.charAt(0)} />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{req.name}</h3>
                    <Badge variant="warning">Pending</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{req.email}</p>
                  <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                    <span>{req.documents} document(s)</span>
                    <span>Submitted {req.submitted}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="gap-1">
                    <ExternalLink className="h-3 w-3" />
                    View Docs
                  </Button>
                  <Button variant="default" size="sm" className="gap-1 bg-emerald-600 hover:bg-emerald-700">
                    <CheckCircle className="h-3 w-3" />
                    Approve
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-1 text-red-500 hover:text-red-600">
                    <XCircle className="h-3 w-3" />
                    Reject
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {requests.length === 0 && (
        <div className="text-center py-20">
          <Shield className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
          <h3 className="font-semibold">No pending requests</h3>
          <p className="text-sm text-muted-foreground">All caught up!</p>
        </div>
      )}
    </div>
  );
}
