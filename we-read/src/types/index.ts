export interface BookWithAuthor {
  id: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  coverImageUrl: string | null;
  genre: string | null;
  tags: string[];
  status: string;
  format: string;
  totalReads: number;
  avgRating: number;
  publishedAt: string | null;
  createdAt: string;
  author: {
    id: string;
    username: string;
    displayName: string | null;
    avatarUrl: string | null;
  };
  _count?: {
    chapters: number;
    reviews: number;
  };
}

export interface ChapterData {
  id: string;
  title: string;
  chapterNumber: number;
  content: string;
  pageCount: number;
}

export interface ReadingSessionData {
  id: string;
  currentPage: number;
  totalPagesRead: number;
  completed: boolean;
}

export interface PageData {
  content: string;
  pageNumber: number;
  totalPages: number;
  ad?: {
    type: "banner" | "interstitial";
  } | null;
}

export interface AnalyticsData {
  totalReads: number;
  totalImpressions: number;
  totalRevenue: number;
  bookCount: number;
  readerCount: number;
  dailyStats: { date: string; reads: number; revenue: number }[];
}
