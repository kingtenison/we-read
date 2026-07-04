"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft, ArrowRight, Settings, Bookmark, Sun, Moon,
  X, ChevronLeft, ChevronRight, BookOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const TOTAL_PAGES = 342;
const AD_INTERVAL = 3;

const sampleContent = `The rain hadn't stopped for three days. Sarah stood at the window of the small police station, watching the water streak down the glass in erratic patterns. The town of Port Haven was drowning, and not just from the storm.

"Chief wants to see you," Officer Martinez said from the doorway.

Sarah turned, wiping a hand across her tired face. "What now?"

"Another letter."

Her stomach tightened. The letters had started arriving six weeks ago, each one more disturbing than the last. All addressed to Margaret Chen, the town's librarian who had now been missing for seventy-two hours.

The police station was a modest two-story building that had seen better days. Fluorescent lights hummed overhead, casting everything in a pale, institutional glow. Sarah had been here for less than a day, but it already felt like weeks.

She found Chief Barnes in his office, a heavyset man in his late fifties with a silver mustache and tired eyes. He held up a plastic evidence bag containing a single sheet of paper.

"Found this tucked under Margaret's welcome mat this morning," he said. "Whoever wrote it didn't know she was already gone."

Sarah took the bag and read the message:

*Your silence speaks louder than words, Margaret. But I'm still listening.*

"Same handwriting as the others?" she asked.

"Identical. Our guy doesn't even try to disguise it."`;

export default function ReaderPage() {
  const params = useParams();
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [fontSize, setFontSize] = useState(18);
  const [darkMode, setDarkMode] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showAd, setShowAd] = useState(false);
  const [adType, setAdType] = useState<"banner" | "interstitial">("banner");

  const isAdPage = currentPage > 0 && currentPage % AD_INTERVAL === 0;

  useEffect(() => {
    if (isAdPage && currentPage !== 1) {
      const type = currentPage % 6 === 0 ? "interstitial" : "banner";
      setAdType(type);
      setShowAd(true);
    } else {
      setShowAd(false);
    }
  }, [currentPage]);

  const goToNextPage = useCallback(() => {
    if (currentPage < TOTAL_PAGES) {
      setCurrentPage((p) => p + 1);
    }
  }, [currentPage]);

  const goToPrevPage = useCallback(() => {
    if (currentPage > 1) {
      setCurrentPage((p) => p - 1);
    }
  }, [currentPage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goToNextPage();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToPrevPage();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNextPage, goToPrevPage]);

  return (
    <div className={`min-h-screen ${darkMode ? "dark" : ""}`}>
      <div className="bg-background text-foreground">
        <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-xl">
          <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back</span>
            </button>

            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">
                Page {currentPage} of {TOTAL_PAGES}
              </span>
              <div className="h-1.5 w-24 sm:w-40 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full bg-weread transition-all duration-300"
                  style={{ width: `${(currentPage / TOTAL_PAGES) * 100}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <Settings className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        {showSettings && (
          <div className="border-b bg-muted/50">
            <div className="mx-auto max-w-4xl px-4 py-4 flex items-center gap-6">
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">Font</span>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setFontSize((s) => Math.max(14, s - 2))}
                    disabled={fontSize <= 14}
                  >
                    A-
                  </Button>
                  <span className="text-sm w-8 text-center">{fontSize}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setFontSize((s) => Math.min(28, s + 2))}
                    disabled={fontSize >= 28}
                  >
                    A+
                  </Button>
                </div>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
              >
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                {darkMode ? "Light" : "Dark"} Mode
              </button>
            </div>
          </div>
        )}

        {showAd && adType === "interstitial" ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm">
            <div className="max-w-md text-center p-8">
              <Badge variant="weread" className="mb-4">Advertisement</Badge>
              <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-weread/20 to-weread/5 border-2 border-dashed border-weread/30 flex items-center justify-center mb-6">
                <BookOpen className="h-16 w-16 text-weread/40" />
              </div>
              <p className="text-sm text-muted-foreground mb-6">
                Support WeRead and our authors by viewing this short ad.
              </p>
              <Button
                variant="weread"
                size="lg"
                onClick={() => setShowAd(false)}
              >
                Continue Reading
              </Button>
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-4xl px-4 py-8">
            <div className="reader-content" style={{ fontSize: `${fontSize}px` }}>
              <p className="text-xs text-muted-foreground mb-6">
                Page {currentPage}
              </p>
              {sampleContent.split("\n\n").map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
              {showAd && adType === "banner" && (
                <div className="mt-8 mb-4 pt-6 border-t">
                  <div className="rounded-lg bg-gradient-to-r from-weread/10 via-background to-weread/10 border p-4 text-center">
                    <p className="text-xs text-muted-foreground mb-2">Advertisement</p>
                    <div className="h-20 rounded-md bg-weread/5 border border-dashed border-weread/20 flex items-center justify-center">
                      <BookOpen className="h-8 w-8 text-weread/30" />
                    </div>
                  </div>
                </div>
              )}
              <p className="text-xs text-muted-foreground mt-8 text-center">
                Page {currentPage} of {TOTAL_PAGES}
              </p>
            </div>
          </div>
        )}

        <div className="sticky bottom-0 border-t bg-background/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={goToPrevPage}
              disabled={currentPage <= 1}
              className="gap-1"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            <div className="flex items-center gap-2">
              <button className="flex items-center justify-center h-11 w-11 rounded-lg hover:bg-muted transition-colors">
                <Bookmark className="h-4 w-4" />
              </button>
            </div>

            <Button
              variant={currentPage >= TOTAL_PAGES ? "weread" : "default"}
              size="sm"
              onClick={goToNextPage}
              disabled={currentPage >= TOTAL_PAGES}
              className="gap-1"
            >
              {currentPage >= TOTAL_PAGES ? "Finish" : "Next"}
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
