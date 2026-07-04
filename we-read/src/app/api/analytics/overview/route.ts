import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const books = await prisma.book.findMany({
    where: { authorId: session.user.id },
    select: { id: true, totalReads: true },
  });

  const impressions = await prisma.adImpression.aggregate({
    where: { book: { authorId: session.user.id } },
    _sum: { revenueAuthor: true },
    _count: true,
  });

  return NextResponse.json({
    totalReads: books.reduce((sum, b) => sum + b.totalReads, 0),
    totalImpressions: impressions._count,
    totalRevenue: impressions._sum.revenueAuthor || 0,
    bookCount: books.length,
  });
}
