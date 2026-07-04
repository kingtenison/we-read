import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const genre = searchParams.get("genre");
  const sort = searchParams.get("sort") || "popular";
  const search = searchParams.get("search");

  const where: any = { status: "PUBLISHED" };

  if (genre && genre !== "All") where.genre = genre;
  if (search) {
    where.OR = [
      { title: { contains: search, mode: "insensitive" } },
      { author: { displayName: { contains: search, mode: "insensitive" } } },
    ];
  }

  const orderBy: any =
    sort === "new" ? { publishedAt: "desc" } : { totalReads: "desc" };

  const books = await prisma.book.findMany({
    where,
    orderBy,
    include: {
      author: {
        select: { id: true, username: true, displayName: true, avatarUrl: true },
      },
      _count: { select: { reviews: true, chapters: true } },
    },
    take: 50,
  });

  return NextResponse.json(books);
}
