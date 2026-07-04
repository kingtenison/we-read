"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { DollarSign, TrendingUp, Wallet, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const monthlyRevenue = [
  { month: "Jan", amount: 42.50 },
  { month: "Feb", amount: 38.20 },
  { month: "Mar", amount: 51.80 },
  { month: "Apr", amount: 63.40 },
  { month: "May", amount: 58.90 },
  { month: "Jun", amount: 72.10 },
];

const payouts = [
  { date: "Mar 1, 2026", amount: "$25.00", status: "Paid" },
  { date: "Feb 1, 2026", amount: "$25.00", status: "Paid" },
];

export default function RevenuePage() {
  const { data: session, status } = useSession();

  if (status === "loading") return null;
  if (!session) redirect("/login");

  const totalRevenue = monthlyRevenue.reduce((sum, m) => sum + m.amount, 0);
  const maxAmount = Math.max(...monthlyRevenue.map((m) => m.amount));

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Revenue</h1>
        <p className="text-muted-foreground mt-1">Track your earnings and payouts</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 inline-flex mb-3">
              <DollarSign className="h-5 w-5 text-emerald-500" />
            </div>
            <p className="text-2xl font-bold">${totalRevenue.toFixed(2)}</p>
            <p className="text-sm text-muted-foreground">Total Revenue</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="p-2 rounded-lg bg-weread/10 inline-flex mb-3">
              <Wallet className="h-5 w-5 text-weread" />
            </div>
            <p className="text-2xl font-bold">$42.30</p>
            <p className="text-sm text-muted-foreground">Available Balance</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30 inline-flex mb-3">
              <TrendingUp className="h-5 w-5 text-purple-500" />
            </div>
            <p className="text-2xl font-bold">$0.08</p>
            <p className="text-sm text-muted-foreground">Est. CPM</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-[1fr_400px] gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Monthly Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between gap-3 h-48">
              {monthlyRevenue.map((m) => (
                <div key={m.month} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full rounded-md bg-gradient-to-t from-weread to-weread/40 hover:opacity-80 transition-opacity relative group"
                    style={{ height: `${(m.amount / maxAmount) * 100}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground text-xs px-2 py-1 rounded shadow opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      ${m.amount.toFixed(2)}
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">{m.month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Payout History</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {payouts.length === 0 ? (
              <div className="text-center py-8">
                <Wallet className="h-10 w-10 text-muted-foreground/50 mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">No payouts yet</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Earn ${(25 - 42.30).toFixed(2)} more to reach the $25 threshold
                </p>
              </div>
            ) : (
              payouts.map((p, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <div>
                    <p className="text-sm font-medium">{p.amount}</p>
                    <p className="text-xs text-muted-foreground">{p.date}</p>
                  </div>
                  <Badge variant="success">{p.status}</Badge>
                </div>
              ))
            )}
            <Button variant="outline" className="w-full gap-2 mt-2">
              <Download className="h-4 w-4" />
              Request Payout
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
