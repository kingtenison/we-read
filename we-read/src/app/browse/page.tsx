"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, Star, BookOpen, Grid3X3, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";

const genres = [
  "All", "Fiction", "Mystery", "Sci-Fi", "Romance", "Fantasy",
  "Thriller", "Adventure", "Horror", "Biography", "History",
];

// Mock data for display
const mockBooks = [
  { id: "1", title: "The Silent Echo", author: "Elena Marchetti", genre: "Mystery", rating: 4.8, reads: "12.4K", pages: 342, status: "Published" },
  { id: "2", title: "Beyond the Horizon", author: "James K. Parker", genre: "Adventure", rating: 4.6, reads: "8.9K", pages: 287, status: "Published" },
  { id: "3", title: "Neon Dreams", author: "Aria Chen", genre: "Sci-Fi", rating: 4.7, reads: "7.2K", pages: 398, status: "Published" },
  { id: "4", title: "Letters from Paris", author: "Sophie Laurent", genre: "Romance", rating: 4.9, reads: "6.8K", pages: 256, status: "Published" },
  { id: "5", title: "The Last Algorithm", author: "Marcus Webb", genre: "Sci-Fi", rating: 4.5, reads: "5.4K", pages: 312, status: "Published" },
  { id: "6", title: "Whispers in the Dark", author: "Lena Okafor", genre: "Horror", rating: 4.4, reads: "4.9K", pages: 221, status: "Published" },
  { id: "7", title: "Crimson Tide", author: "Robert K. Lee", genre: "Thriller", rating: 4.3, reads: "4.1K", pages: 367, status: "Published" },
  { id: "8", title: "The Enchanted Forest", author: "Tara Mills", genre: "Fantasy", rating: 4.7, reads: "3.8K", pages: 445, status: "Published" },
];

export default function BrowsePage() {
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState("popular");

  const filteredBooks = mockBooks.filter((book) => {
    const matchesSearch = book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = selectedGenre === "All" || book.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Browse Books</h1>
        <p className="text-muted-foreground mt-1">
          Discover your next great read
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <aside className="lg:w-56 shrink-0">
          <div className="space-y-4 lg:sticky lg:top-24">
            <div>
              <h3 className="text-sm font-semibold mb-3">Genres</h3>
              <div className="flex flex-wrap lg:flex-col gap-1.5">
                {genres.map((genre) => (
                  <button
                    key={genre}
                    onClick={() => setSelectedGenre(genre)}
                    className={`text-sm px-3 py-1.5 rounded-lg text-left transition-colors ${
                      selectedGenre === genre
                        ? "bg-weread text-white"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    {genre}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by title or author..."
                className="pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Select
                options={[
                  { value: "popular", label: "Most Popular" },
                  { value: "new", label: "Newest" },
                  { value: "rating", label: "Highest Rated" },
                ]}
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-32 sm:w-36"
              />
              <div className="flex border rounded-lg overflow-hidden">
                <button
                  onClick={() => setView("grid")}
                  className={`p-2 ${view === "grid" ? "bg-muted" : "hover:bg-muted"}`}
                >
                  <Grid3X3 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setView("list")}
                  className={`p-2 ${view === "list" ? "bg-muted" : "hover:bg-muted"}`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className={view === "grid"
            ? "grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            : "space-y-3"
          }>
            {filteredBooks.map((book) => (
              view === "grid" ? (
                <Link key={book.id} href={`/books/${book.id}`}>
                  <Card className="group overflow-hidden border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full">
                    <div className="aspect-[3/4] bg-gradient-to-br from-weread/20 to-weread/5 flex items-center justify-center">
                      <BookOpen className="h-12 w-12 text-weread/40 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <CardContent className="p-4">
                      <Badge variant="weread" className="mb-2">{book.genre}</Badge>
                      <h3 className="font-semibold leading-tight group-hover:text-weread transition-colors">
                        {book.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{book.author}</p>
                      <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          {book.rating}
                        </div>
                        <span>{book.reads} reads</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ) : (
                <Link key={book.id} href={`/books/${book.id}`}>
                  <Card className="group hover:shadow transition-all duration-200">
                    <CardContent className="p-4 flex items-center gap-3 sm:gap-4">
                      <div className="h-16 w-12 shrink-0 rounded-md bg-gradient-to-br from-weread/20 to-weread/5 flex items-center justify-center">
                        <BookOpen className="h-6 w-6 text-weread/40" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold group-hover:text-weread transition-colors text-sm sm:text-base">{book.title}</h3>
                        <p className="text-xs sm:text-sm text-muted-foreground">{book.author}</p>
                      </div>
                      <Badge variant="weread" className="hidden sm:inline-flex">{book.genre}</Badge>
                      <div className="flex items-center gap-1 text-xs sm:text-sm shrink-0">
                        <Star className="h-3 sm:h-3.5 w-3 sm:w-3.5 fill-amber-400 text-amber-400" />
                        {book.rating}
                      </div>
                      <span className="text-xs sm:text-sm text-muted-foreground shrink-0">{book.reads}</span>
                    </CardContent>
                  </Card>
                </Link>
              )
            ))}
          </div>

          {filteredBooks.length === 0 && (
            <div className="text-center py-20">
              <BookOpen className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="font-semibold mb-1">No books found</h3>
              <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
