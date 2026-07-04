import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
  });

  if (!user || user.balance < 25) {
    return NextResponse.json(
      { error: "Insufficient balance. Minimum $25 required." },
      { status: 400 }
    );
  }

  const payout = await prisma.payout.create({
    data: {
      authorId: user.id,
      amount: user.balance,
    },
  });

  await prisma.user.update({
    where: { id: user.id },
    data: { balance: 0 },
  });

  return NextResponse.json(payout, { status: 201 });
}

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payouts = await prisma.payout.findMany({
    where: { authorId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(payouts);
}
