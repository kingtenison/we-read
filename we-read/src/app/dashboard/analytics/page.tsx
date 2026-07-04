"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { TrendingUp, Eye, DollarSign, Users, ArrowUp, ArrowDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const stats = [
  { label: "Total Reads", value: "24,832", change: "+12.5%", up: true, icon: Eye },
  { label: "Ad Impressions", value: "48,291", change: "+8.3%", up: true, icon: TrendingUp },
  { label: "Revenue", value: "$186.42", change: "+15.2%", up: true, icon: DollarSign },
  { label: "Active Readers", value: "1,247", change: "-2.1%", up: false, icon: Users },
];

const weeklyData = [
  { day: "Mon", reads: 340, revenue: 2.45 },
  { day: "Tue", reads: 420, revenue: 3.10 },
  { day: "Wed", reads: 380, revenue: 2.80 },
  { day: "Thu", reads: 510, revenue: 3.75 },
  { day: "Fri", reads: 460, revenue: 3.40 },
  { day: "Sat", reads: 620, revenue: 4.60 },
  { day: "Sun", reads: 580, revenue: 4.30 },
];

const perBookStats = [
  { title: "The Silent Echo", reads: "12,430", impressions: "24,150", revenue: "$89.20", completion: "68%" },
  { title: "Beyond the Horizon", reads: "8,920", impressions: "17,310", revenue: "$54.30", completion: "72%" },
  { title: "Neon Dreams", reads: "2,110", impressions: "4,090", revenue: "$18.50", completion: "45%" },
];

export default function AnalyticsPage() {
  const { data: session, status } = useSession();

  if (status === "loading") return null;
  if (!session) redirect("/login");

  const maxReads = Math.max(...weeklyData.map((d) => d.reads));

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground mt-1">Track your readership and earnings</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-lg ${stat.label === "Revenue" ? "bg-emerald-100 dark:bg-emerald-900/30" : "bg-weread/10"}`}>
                  <stat.icon className={`h-5 w-5 ${stat.label === "Revenue" ? "text-emerald-500" : "text-weread"}`} />
                </div>
                <Badge variant={stat.up ? "success" : "destructive"} className="text-xs">
                  {stat.up ? <ArrowUp className="h-3 w-3 inline" /> : <ArrowDown className="h-3 w-3 inline" />}
                  {stat.change}
                </Badge>
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_400px] gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Weekly Reads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between gap-2 h-40">
              {weeklyData.map((day) => (
                <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full rounded-md bg-weread/20 hover:bg-weread/30 transition-colors relative group"
                    style={{ height: `${(day.reads / maxReads) * 100}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground text-xs px-2 py-1 rounded shadow opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {day.reads} reads
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">{day.day}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Per-Book Performance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {perBookStats.map((book) => (
              <div key={book.title} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{book.title}</span>
                  <span className="text-xs text-muted-foreground">{book.revenue}</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{book.reads} reads</span>
                  <span>{book.impressions} impressions</span>
                  <span>{book.completion} completion</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-weread"
                    style={{ width: book.completion }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
