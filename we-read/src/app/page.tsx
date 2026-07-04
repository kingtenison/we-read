import Link from "next/link";
import { BookOpen, TrendingUp, Sparkles, Users, ArrowRight, Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: BookOpen,
    title: "Read Anywhere",
    desc: "Access thousands of books from any device. Start reading instantly, no app required.",
  },
  {
    icon: Sparkles,
    title: "Discover Stories",
    desc: "Explore curated collections, trending picks, and hidden gems from emerging authors.",
  },
  {
    icon: Users,
    title: "Support Authors",
    desc: "Every read supports writers. Your attention helps authors earn through our ad-revenue model.",
  },
  {
    icon: TrendingUp,
    title: "Write & Earn",
    desc: "Publish your work, grow your audience, and earn revenue based on how many pages readers enjoy.",
  },
];

const trendingBooks = [
  { id: "1", title: "The Silent Echo", author: "Elena Marchetti", reads: "12.4K", rating: 4.8, genre: "Mystery" },
  { id: "2", title: "Beyond the Horizon", author: "James K. Parker", reads: "8.9K", rating: 4.6, genre: "Adventure" },
  { id: "3", title: "Neon Dreams", author: "Aria Chen", reads: "7.2K", rating: 4.7, genre: "Sci-Fi" },
  { id: "4", title: "Letters from Paris", author: "Sophie Laurent", reads: "6.8K", rating: 4.9, genre: "Romance" },
];

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-weread/5 via-transparent to-weread/5" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="mx-auto max-w-3xl text-center relative">
            <div className="inline-flex items-center gap-2 rounded-full border bg-muted/50 px-4 py-1.5 text-sm text-muted-foreground mb-8">
              <Sparkles className="h-3.5 w-3.5 text-weread" />
              Free reading platform for everyone
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight">
              Where Stories Come{" "}
              <span className="gradient-text">Alive</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Read books for free. Support your favorite authors. Publish your own stories
              and earn revenue from every page read.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Link href="/register" className="w-full sm:w-auto">
                <Button variant="weread" size="xl" className="gap-2 w-full sm:w-auto">
                  Start Reading Free
                  <ArrowRight className="h-5 w-5 shrink-0" />
                </Button>
              </Link>
              <Link href="/browse" className="w-full sm:w-auto">
                <Button variant="outline" size="xl" className="w-full sm:w-auto">
                  Explore Books
                </Button>
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 shrink-0 text-weread" />
                <span>10K+ Books</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 shrink-0 text-weread" />
                <span>50K+ Readers</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 shrink-0 text-weread" />
                <span>500+ Authors</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t bg-muted/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight">Why WeRead?</h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              A platform built for both readers and writers
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="border-0 bg-background shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-weread/10 text-weread mb-4">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Trending Now</h2>
            <p className="mt-1 text-muted-foreground">Most popular reads this week</p>
          </div>
          <Link href="/browse">
            <Button variant="ghost" className="gap-2">
              View All <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingBooks.map((book) => (
            <Link key={book.id} href={`/books/${book.id}`}>
              <Card className="group overflow-hidden border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                <div className="aspect-[3/4] bg-gradient-to-br from-weread/20 to-weread/5 flex items-center justify-center">
                  <BookOpen className="h-12 w-12 text-weread/40 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-weread bg-weread/10 px-2 py-0.5 rounded-full">
                      {book.genre}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {book.rating}
                    </div>
                  </div>
                  <h3 className="font-semibold leading-tight group-hover:text-weread transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-0.5">{book.author}</p>
                  <p className="text-xs text-muted-foreground mt-2">{book.reads} reads</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-weread/5 border-t border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                Write & Earn Revenue
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Publish your stories and earn from every page readers enjoy. 
                Our ad-revenue model means you get paid based on real engagement.
                Get detailed analytics on your readership and earnings.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "70% revenue share on all ad impressions",
                  "Detailed readership analytics dashboard",
                  "Easy payout system with $25 threshold",
                  "Verified author badge for credibility",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <div className="mt-0.5 h-5 w-5 rounded-full bg-weread/10 flex items-center justify-center shrink-0">
                      <Sparkles className="h-3 w-3 text-weread" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/register">
                <Button variant="weread" size="lg">
                  Become an Author
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-weread/10 to-transparent rounded-2xl" />
              <div className="relative bg-card border rounded-2xl p-8 shadow-lg">
                <Quote className="h-8 w-8 text-weread/30 mb-4" />
                <p className="text-lg leading-relaxed mb-6">
                  WeRead helped me find an audience for my debut novel. 
                  The revenue model means I earn from every reader, not just purchases.
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-weread/20 flex items-center justify-center text-sm font-medium text-weread">
                    EM
                  </div>
                  <div>
                    <p className="font-medium text-sm">Elena Marchetti</p>
                    <p className="text-xs text-muted-foreground">Verified Author</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight mb-4">
            Ready to start reading?
          </h2>
          <p className="text-muted-foreground mb-8">
            Join thousands of readers and authors on WeRead. It&apos;s free.
          </p>
          <Link href="/register">
            <Button variant="weread" size="xl" className="gap-2">
              Get Started Free
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
