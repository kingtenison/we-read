"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Shield, Users, BookOpen, DollarSign, CheckSquare, ArrowRight, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const adminStats = [
  { label: "Total Users", value: "2,847", icon: Users, color: "text-blue-500 bg-blue-100 dark:bg-blue-900/30" },
  { label: "Total Books", value: "1,234", icon: BookOpen, color: "text-weread bg-weread/10" },
  { label: "Platform Revenue", value: "$4,892", icon: DollarSign, color: "text-emerald-500 bg-emerald-100 dark:bg-emerald-900/30" },
  { label: "Pending Verifications", value: "12", icon: CheckSquare, color: "text-amber-500 bg-amber-100 dark:bg-amber-900/30" },
];

const adminLinks = [
  { label: "Verification Requests", desc: "Review author documents", href: "/admin/verification", count: "12", color: "amber" },
  { label: "Manage Books", desc: "Moderate book listings", href: "/admin/books", count: "3 flagged", color: "blue" },
  { label: "Manage Users", desc: "View and manage accounts", href: "/admin/users", count: "", color: "purple" },
  { label: "Ad Inventory", desc: "Manage ad placements", href: "/admin/ads", count: "", color: "emerald" },
  { label: "Platform Stats", desc: "Full platform analytics", href: "/admin/stats", count: "", color: "weread" },
];

export default function AdminPage() {
  const { data: session, status } = useSession();

  if (status === "loading") return null;
  if (!session || (session.user as any)?.role !== "ADMIN") redirect("/");

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Shield className="h-6 w-6 text-weread" />
          <h1 className="text-3xl font-bold tracking-tight">Admin Panel</h1>
        </div>
        <p className="text-muted-foreground">Manage your platform</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {adminStats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className={`p-2 rounded-lg ${stat.color} inline-flex mb-3`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {adminLinks.map((link) => (
          <Link key={link.label} href={link.href}>
            <Card className="group hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 h-full">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold group-hover:text-weread transition-colors">{link.label}</h3>
                  {link.count && (
                    <Badge variant="warning">{link.count}</Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{link.desc}</p>
                <div className="flex items-center gap-1 mt-4 text-sm text-weread font-medium">
                  Manage <ArrowRight className="h-3 w-3" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
