import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await auth();
  const { bookId } = await req.json();

  if (!bookId) {
    return NextResponse.json({ error: "Book ID required" }, { status: 400 });
  }

  const session_record = await prisma.readingSession.create({
    data: {
      userId: session?.user?.id || null,
      bookId,
      currentPage: 1,
    },
  });

  return NextResponse.json(session_record, { status: 201 });
}
