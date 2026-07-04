import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { calculateRevenue } from "@/lib/ad-engine";

export async function POST(req: Request) {
  const session = await auth();
  const body = await req.json();

  const { sessionId, bookId, pageNumber, adType } = body;

  if (!sessionId || !bookId || !pageNumber) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const revenue = calculateRevenue(1);

  const impression = await prisma.adImpression.create({
    data: {
      sessionId,
      bookId,
      userId: session?.user?.id || null,
      pageNumber,
      adType: adType || "BANNER",
      revenuePlatform: revenue.revenuePlatform,
      revenueAuthor: revenue.revenueAuthor,
    },
  });

  await prisma.user.updateMany({
    where: {
      books: { some: { id: bookId } },
    },
    data: {
      balance: { increment: revenue.revenueAuthor },
    },
  });

  return NextResponse.json(impression, { status: 201 });
}
