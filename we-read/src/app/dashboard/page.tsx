"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  BookOpen, TrendingUp, DollarSign, Users, ArrowRight,
  BookMarked, Clock, Eye
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const stats = [
  { label: "Total Reads", value: "24.8K", icon: Eye, change: "+12%", color: "text-blue-500 bg-blue-100 dark:bg-blue-900/30" },
  { label: "Revenue", value: "$186.42", icon: DollarSign, change: "+8%", color: "text-emerald-500 bg-emerald-100 dark:bg-emerald-900/30" },
  { label: "Active Books", value: "4", icon: BookOpen, color: "text-weread bg-weread/10" },
  { label: "Total Readers", value: "1,247", icon: Users, change: "+15%", color: "text-purple-500 bg-purple-100 dark:bg-purple-900/30" },
];

const recentBooks = [
  { id: "1", title: "The Silent Echo", reads: "12.4K", revenue: "$89.20", status: "Published" },
  { id: "2", title: "Beyond the Horizon", reads: "8.9K", revenue: "$54.30", status: "Published" },
  { id: "3", title: "Neon Dreams", reads: "2.1K", revenue: "$18.50", status: "Published" },
];

export default function DashboardPage() {
  const { data: session, status } = useSession();

  if (status === "loading") return null;
  if (!session) redirect("/login");

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back, {session.user?.name || "Reader"}
          </p>
        </div>
        <Link href="/dashboard/books/new">
          <Button variant="weread" className="gap-2">
            <BookOpen className="h-4 w-4" />
            New Book
          </Button>
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-lg ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
                {stat.change && (
                  <Badge variant="success" className="text-xs">
                    {stat.change}
                  </Badge>
                )}
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_400px] gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Your Books</CardTitle>
            <Link href="/dashboard/books">
              <Button variant="ghost" size="sm" className="gap-1 text-xs">
                View All <ArrowRight className="h-3 w-3" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentBooks.map((book) => (
                <Link
                  key={book.id}
                  href={`/dashboard/books/${book.id}/edit`}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-8 rounded bg-gradient-to-br from-weread/20 to-weread/5 flex items-center justify-center">
                      <BookOpen className="h-4 w-4 text-weread/60" />
                    </div>
                    <div>
                      <p className="text-sm font-medium group-hover:text-weread transition-colors">{book.title}</p>
                      <p className="text-xs text-muted-foreground">{book.reads} reads</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{book.revenue}</p>
                    <Badge variant="success" className="text-xs">{book.status}</Badge>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/dashboard/books/new">
              <Button variant="outline" className="w-full justify-start gap-3 h-12">
                <BookOpen className="h-4 w-4 text-weread" />
                Publish a New Book
              </Button>
            </Link>
            <Link href="/dashboard/analytics">
              <Button variant="outline" className="w-full justify-start gap-3 h-12">
                <TrendingUp className="h-4 w-4 text-weread" />
                View Analytics
              </Button>
            </Link>
            <Link href="/dashboard/revenue">
              <Button variant="outline" className="w-full justify-start gap-3 h-12">
                <DollarSign className="h-4 w-4 text-weread" />
                Revenue Details
              </Button>
            </Link>
            <Link href="/dashboard/verification">
              <Button variant="outline" className="w-full justify-start gap-3 h-12">
                <Users className="h-4 w-4 text-weread" />
                Author Verification
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
