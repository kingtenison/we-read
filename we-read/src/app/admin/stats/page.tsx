"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { TrendingUp, Users, BookOpen, DollarSign, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const monthlyStats = [
  { month: "Jan", reads: 4500, revenue: 340 },
  { month: "Feb", reads: 5200, revenue: 390 },
  { month: "Mar", reads: 6100, revenue: 460 },
  { month: "Apr", reads: 5800, revenue: 430 },
  { month: "May", reads: 7200, revenue: 540 },
  { month: "Jun", reads: 8400, revenue: 620 },
];

export default function AdminStatsPage() {
  const { data: session, status } = useSession();

  if (status === "loading") return null;
  if (!session || (session.user as any)?.role !== "ADMIN") redirect("/");

  const maxRevenue = Math.max(...monthlyStats.map((m) => m.revenue));

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <TrendingUp className="h-6 w-6 text-weread" />
          <h1 className="text-3xl font-bold tracking-tight">Platform Stats</h1>
        </div>
        <p className="text-muted-foreground">Full platform analytics and metrics</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-6">
            <p className="text-3xl font-bold">37,200</p>
            <p className="text-sm text-muted-foreground">Total Reads</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-3xl font-bold">$2,780</p>
            <p className="text-sm text-muted-foreground">Platform Revenue (30%)</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-3xl font-bold">2,847</p>
            <p className="text-sm text-muted-foreground">Registered Users</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-3xl font-bold">1,234</p>
            <p className="text-sm text-muted-foreground">Books Published</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Monthly Platform Revenue</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end justify-between gap-3 h-48">
            {monthlyStats.map((m) => (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full rounded-md bg-gradient-to-t from-weread to-weread/40 hover:opacity-80 transition-opacity relative group"
                  style={{ height: `${(m.revenue / maxRevenue) * 100}%` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground text-xs px-2 py-1 rounded shadow opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    ${m.revenue}
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{m.month}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
