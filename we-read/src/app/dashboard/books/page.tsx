"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { BookOpen, Plus, MoreHorizontal, Eye, Edit3 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const books = [
  { id: "1", title: "The Silent Echo", genre: "Mystery", reads: "12.4K", revenue: "$89.20", status: "Published", pages: 342, chapters: 5 },
  { id: "2", title: "Beyond the Horizon", genre: "Adventure", reads: "8.9K", revenue: "$54.30", status: "Published", pages: 287, chapters: 4 },
  { id: "3", title: "Neon Dreams (Draft)", genre: "Sci-Fi", reads: "0", revenue: "$0.00", status: "Draft", pages: 0, chapters: 0 },
];

export default function MyBooksPage() {
  const { data: session, status } = useSession();

  if (status === "loading") return null;
  if (!session) redirect("/login");

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Books</h1>
          <p className="text-muted-foreground mt-1">Manage your published works</p>
        </div>
        <Link href="/dashboard/books/new">
          <Button variant="weread" className="gap-2">
            <Plus className="h-4 w-4" />
            New Book
          </Button>
        </Link>
      </div>

      <div className="space-y-3">
        {books.map((book) => (
          <Card key={book.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="h-16 w-12 shrink-0 rounded-lg bg-gradient-to-br from-weread/20 to-weread/5 flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-weread/40" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{book.title}</h3>
                    <Badge variant={book.status === "Published" ? "success" : "secondary"}>
                      {book.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                    <span>{book.genre}</span>
                    <span>{book.chapters} chapters</span>
                    <span>{book.pages} pages</span>
                    <span>{book.reads} reads</span>
                  </div>
                </div>
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium">{book.revenue}</p>
                  <p className="text-xs text-muted-foreground">earned</p>
                </div>
                <div className="flex items-center gap-1">
                  <Link href={`/books/${book.id}`}>
                    <Button variant="ghost" size="icon" className="h-10 w-10">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href={`/dashboard/books/${book.id}/edit`}>
                    <Button variant="ghost" size="icon" className="h-10 w-10">
                      <Edit3 className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
