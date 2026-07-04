"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { BookOpen, Star, Shield, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

const author = {
  name: "Elena Marchetti",
  username: "elena_marchetti",
  bio: "Award-winning mystery author with a passion for crafting suspenseful stories that keep readers guessing until the very last page. Based in Seattle, Washington.",
  avatar: null,
  verified: true,
  joined: "January 2026",
  books: 2,
  totalReads: "21.3K",
};

const books = [
  { id: "1", title: "The Silent Echo", genre: "Mystery", rating: 4.8, reads: "12.4K" },
  { id: "2", title: "Beyond the Horizon", genre: "Adventure", rating: 4.6, reads: "8.9K" },
];

export default function AuthorPage() {
  const params = useParams();

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-10">
        <Avatar size="xl" fallback={author.name.charAt(0)} />
        <div className="text-center sm:text-left">
          <div className="flex items-center gap-2 justify-center sm:justify-start">
            <h1 className="text-3xl font-bold tracking-tight">{author.name}</h1>
            {author.verified && (
              <Shield className="h-5 w-5 text-weread" />
            )}
          </div>
          <p className="text-muted-foreground mt-1">@{author.username}</p>
          <div className="flex items-center gap-4 mt-3 text-sm justify-center sm:justify-start">
            <div className="flex items-center gap-1 text-muted-foreground">
              <BookOpen className="h-4 w-4" />
              {author.books} books
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Star className="h-4 w-4 text-amber-400" />
              {author.totalReads} reads
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              Joined {author.joined}
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-2">About</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">{author.bio}</p>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-4">Books by {author.name}</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {books.map((book) => (
            <Link key={book.id} href={`/books/${book.id}`}>
              <Card className="group hover:shadow-md transition-all duration-200 hover:-translate-y-0.5">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="h-16 w-12 shrink-0 rounded-lg bg-gradient-to-br from-weread/20 to-weread/5 flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-weread/40" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold group-hover:text-weread transition-colors">{book.title}</h3>
                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                      <Badge variant="weread" className="text-xs">{book.genre}</Badge>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {book.rating}
                      </div>
                      <span>{book.reads} reads</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
