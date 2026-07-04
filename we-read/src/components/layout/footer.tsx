import Link from "next/link";
import { BookOpen } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-weread text-white">
                <BookOpen className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold">
                We<span className="text-weread">Read</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              A platform for authors to share their stories with the world. Read free, support writers.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-3">Explore</h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="/browse" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Browse Books
                </Link>
              </li>
              <li>
                <Link href="/browse?sort=popular" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Popular
                </Link>
              </li>
              <li>
                <Link href="/browse?sort=new" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  New Releases
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-3">For Authors</h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="/dashboard/books/new" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Publish a Book
                </Link>
              </li>
              <li>
                <Link href="/dashboard/verification" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Become Verified
                </Link>
              </li>
              <li>
                <Link href="/dashboard/analytics" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Author Analytics
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-3">Company</h3>
            <ul className="space-y-2.5">
              <li>
                <span className="text-sm text-muted-foreground">About</span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">Terms of Service</span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">Privacy Policy</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t text-center">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} WeRead. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
