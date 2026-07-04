"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { BookOpen, Star, Clock, Users, Share2, Bookmark, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";

const book = {
  id: "1",
  title: "The Silent Echo",
  author: { name: "Elena Marchetti", username: "elena_marchetti", avatar: null },
  genre: "Mystery",
  rating: 4.8,
  totalRatings: 342,
  reads: "12.4K",
  pages: 342,
  status: "Published",
  publishedAt: "Jan 15, 2026",
  description:
    "In a small coastal town where everyone knows everyone, the sudden disappearance of a beloved librarian sends ripples through the community. Detective Sarah Chen arrives to find a town full of secrets and silence.\n\nAs she digs deeper, she discovers that the librarian had been receiving anonymous letters for months. The closer Sarah gets to the truth, the more dangerous the investigation becomes.\n\nA gripping mystery that will keep you turning pages until the very end.",
  tags: ["mystery", "suspense", "small-town", "detective"],
};

const chapters = [
  { num: 1, title: "The Disappearance", pages: 28 },
  { num: 2, title: "Arrival", pages: 32 },
  { num: 3, title: "The Letters", pages: 25 },
  { num: 4, title: "Suspects", pages: 30 },
  { num: 5, title: "Unraveling", pages: 27 },
];

export default function BookDetailPage() {
  const params = useParams();

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/browse"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Browse
      </Link>

      <div className="grid md:grid-cols-[300px_1fr] gap-6 md:gap-8">
        <div className="md:sticky md:top-24 self-start">
          <div className="max-w-[240px] sm:max-w-none mx-auto aspect-[3/4] rounded-xl bg-gradient-to-br from-weread/30 to-weread/5 flex items-center justify-center border shadow-lg">
            <BookOpen className="h-16 sm:h-20 w-16 sm:w-20 text-weread/40" />
          </div>

          <div className="mt-4 flex gap-2">
            <Link href={`/books/${params.id}/read`} className="flex-1 min-w-0">
              <Button variant="weread" size="lg" className="w-full gap-2">
                <BookOpen className="h-4 w-4 shrink-0" />
                <span className="truncate">Start Reading</span>
              </Button>
            </Link>
            <Button variant="outline" size="icon" className="h-12 w-12 shrink-0 rounded-lg">
              <Bookmark className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-12 w-12 shrink-0 rounded-lg">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <Badge variant="weread">{book.genre}</Badge>
            <Badge variant="success">{book.status}</Badge>
          </div>

          <h1 className="text-3xl font-bold tracking-tight">{book.title}</h1>

          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-2">
              <Avatar size="sm" fallback={book.author.name.charAt(0)} />
              <Link href={`/authors/${book.author.username}`} className="text-sm font-medium hover:text-weread transition-colors">
                {book.author.name}
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="font-medium text-foreground">{book.rating}</span>
              <span>({book.totalRatings})</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              {book.reads} reads
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              Published {book.publishedAt}
            </div>
          </div>

          <div className="mt-6">
            <h2 className="font-semibold mb-2">About this book</h2>
            <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
              {book.description}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {book.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                #{tag}
              </Badge>
            ))}
          </div>

          <div className="mt-8">
            <h2 className="font-semibold mb-4">Chapters</h2>
            <div className="space-y-1">
              {chapters.map((ch) => (
                <div
                  key={ch.num}
                  className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-muted-foreground w-6">
                      {ch.num}.
                    </span>
                    <span className="text-sm font-medium">{ch.title}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{ch.pages} pages</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
