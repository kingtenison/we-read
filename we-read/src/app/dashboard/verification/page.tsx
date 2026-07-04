"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { Shield, Upload, CheckCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export default function VerificationPage() {
  const { data: session, status } = useSession();

  if (status === "loading") return null;
  if (!session) redirect("/login");

  const verificationStatus: string = "none";

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Author Verification</h1>
        <p className="text-muted-foreground mt-1">
          Get verified to build trust with your readers
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-weread/10">
              <Shield className="h-5 w-5 text-weread" />
            </div>
            <div>
              <CardTitle>Verified Author Badge</CardTitle>
              <CardDescription>
                A verified badge shows readers you&apos;re a legitimate author
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {verificationStatus === "approved" ? (
            <div className="flex items-center gap-3 p-4 rounded-lg bg-emerald-50 dark:bg-emerald-900/20">
              <CheckCircle className="h-6 w-6 text-emerald-500" />
              <div>
                <p className="font-medium text-emerald-700 dark:text-emerald-300">You&apos;re verified!</p>
                <p className="text-sm text-emerald-600 dark:text-emerald-400">
                  Your verified badge is active on your profile and books.
                </p>
              </div>
            </div>
          ) : verificationStatus === "pending" ? (
            <div className="flex items-center gap-3 p-4 rounded-lg bg-amber-50 dark:bg-amber-900/20">
              <Clock className="h-6 w-6 text-amber-500" />
              <div>
                <p className="font-medium text-amber-700 dark:text-amber-300">Verification pending</p>
                <p className="text-sm text-amber-600 dark:text-amber-400">
                  Your documents are being reviewed. This usually takes 1-3 business days.
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                <h3 className="text-sm font-medium">Benefits of verification</h3>
                <ul className="space-y-2">
                  {[
                    "Blue verified badge on your profile",
                    "Higher visibility in search results",
                    "Increased reader trust",
                    "Priority support",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-weread mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border-2 border-dashed border-muted-foreground/30 p-6 text-center">
                <Upload className="h-8 w-8 text-muted-foreground/50 mx-auto mb-2" />
                <p className="text-sm font-medium">Upload verification documents</p>
                <p className="text-xs text-muted-foreground mt-1 mb-4">
                  Government ID, publishing contracts, or writing portfolio
                </p>
                <Button variant="outline" size="sm">
                  Upload Documents
                </Button>
              </div>

              <Button variant="weread" className="w-full" onClick={() => toast.success("Verification request submitted!")}>
                Submit for Review
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
