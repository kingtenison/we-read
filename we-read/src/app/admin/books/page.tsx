"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { BookOpen, Search, MoreHorizontal } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const books = [
  { id: "1", title: "The Silent Echo", author: "Elena Marchetti", genre: "Mystery", reads: "12.4K", status: "Published", flagged: false },
  { id: "2", title: "Beyond the Horizon", author: "James K. Parker", genre: "Adventure", reads: "8.9K", status: "Published", flagged: false },
  { id: "3", title: "Questionable Content", author: "Unknown", genre: "Other", reads: "234", status: "Published", flagged: true },
];

export default function AdminBooksPage() {
  const { data: session, status } = useSession();

  if (status === "loading") return null;
  if (!session || (session.user as any)?.role !== "ADMIN") redirect("/");

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <BookOpen className="h-6 w-6 text-weread" />
            <h1 className="text-3xl font-bold tracking-tight">Books</h1>
          </div>
          <p className="text-muted-foreground">Moderate book listings</p>
        </div>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search books..." className="pl-9" />
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="divide-y">
            {books.map((book) => (
              <div key={book.id} className="flex items-center gap-4 p-4 hover:bg-muted/30 transition-colors">
                <div className="h-12 w-9 shrink-0 rounded bg-gradient-to-br from-weread/20 to-weread/5 flex items-center justify-center">
                  <BookOpen className="h-5 w-5 text-weread/40" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-medium">{book.title}</h3>
                    {book.flagged && <Badge variant="destructive" className="text-xs">Flagged</Badge>}
                  </div>
                  <p className="text-xs text-muted-foreground">{book.author} · {book.genre}</p>
                </div>
                <Badge variant={book.status === "Published" ? "success" : "secondary"}>
                  {book.status}
                </Badge>
                <span className="text-xs text-muted-foreground">{book.reads}</span>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" className="text-xs">Archive</Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
