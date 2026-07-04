"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { Users, Shield, MoreHorizontal } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";

const users = [
  { id: "1", name: "Elena Marchetti", email: "elena@example.com", role: "AUTHOR", verified: true, books: 3, joined: "Jan 2026" },
  { id: "2", name: "James K. Parker", email: "james@example.com", role: "AUTHOR", verified: true, books: 2, joined: "Feb 2026" },
  { id: "3", name: "John Doe", email: "john@example.com", role: "READER", verified: false, books: 0, joined: "Mar 2026" },
  { id: "4", name: "Admin User", email: "admin@weread.com", role: "ADMIN", verified: true, books: 0, joined: "Jan 2026" },
];

export default function AdminUsersPage() {
  const { data: session, status } = useSession();

  if (status === "loading") return null;
  if (!session || (session.user as any)?.role !== "ADMIN") redirect("/");

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Users className="h-6 w-6 text-weread" />
          <h1 className="text-3xl font-bold tracking-tight">Users</h1>
        </div>
        <p className="text-muted-foreground">Manage platform users</p>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="divide-y">
            {users.map((user) => (
              <div key={user.id} className="flex items-center gap-4 p-4 hover:bg-muted/30 transition-colors">
                <Avatar size="md" fallback={user.name.charAt(0)} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-medium">{user.name}</h3>
                    {user.verified && (
                      <Shield className="h-3.5 w-3.5 text-weread" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                </div>
                <Badge variant={user.role === "ADMIN" ? "destructive" : user.role === "AUTHOR" ? "weread" : "secondary"}>
                  {user.role}
                </Badge>
                <span className="text-xs text-muted-foreground w-16">{user.books} books</span>
                <span className="text-xs text-muted-foreground hidden sm:block">{user.joined}</span>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
