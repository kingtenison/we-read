"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { DollarSign, Plus, MoreHorizontal } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const adSlots = [
  { id: "1", name: "Banner - Every 3rd Page", type: "Banner", cpm: "$1.50", impressions: "24,150", revenue: "$36.22", status: "Active" },
  { id: "2", name: "Interstitial - Every 6th Page", type: "Interstitial", cpm: "$3.00", impressions: "12,080", revenue: "$36.24", status: "Active" },
  { id: "3", name: "Footer Banner", type: "Banner", cpm: "$0.75", impressions: "8,420", revenue: "$6.32", status: "Paused" },
];

export default function AdminAdsPage() {
  const { data: session, status } = useSession();

  if (status === "loading") return null;
  if (!session || (session.user as any)?.role !== "ADMIN") redirect("/");

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="h-6 w-6 text-weread" />
            <h1 className="text-3xl font-bold tracking-tight">Ad Inventory</h1>
          </div>
          <p className="text-muted-foreground">Manage ad placements and CPM rates</p>
        </div>
        <Button variant="weread" className="gap-2">
          <Plus className="h-4 w-4" />
          New Ad Slot
        </Button>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardContent className="p-6">
            <p className="text-2xl font-bold">$78.78</p>
            <p className="text-sm text-muted-foreground">Total Ad Revenue</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-2xl font-bold">44,650</p>
            <p className="text-sm text-muted-foreground">Total Impressions</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-2xl font-bold">$1.76</p>
            <p className="text-sm text-muted-foreground">Avg. CPM</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="divide-y">
            {adSlots.map((slot) => (
              <div key={slot.id} className="flex items-center gap-4 p-4 hover:bg-muted/30 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-medium">{slot.name}</h3>
                    <Badge variant={slot.status === "Active" ? "success" : "secondary"}>
                      {slot.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                    <span>{slot.type}</span>
                    <span>CPM: {slot.cpm}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{slot.revenue}</p>
                  <p className="text-xs text-muted-foreground">{slot.impressions} impressions</p>
                </div>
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
