import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const book = await prisma.book.findUnique({
    where: { id },
    include: {
      author: {
        select: { id: true, username: true, displayName: true, avatarUrl: true },
      },
      chapters: {
        orderBy: { chapterNumber: "asc" },
        select: { id: true, title: true, chapterNumber: true, pageCount: true },
      },
      _count: { select: { reviews: true } },
    },
  });

  if (!book) {
    return NextResponse.json({ error: "Book not found" }, { status: 404 });
  }

  return NextResponse.json(book);
}
