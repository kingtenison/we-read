import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user || (session.user as any)?.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const { status, notes } = await req.json();

  const request = await prisma.verificationRequest.update({
    where: { id },
    data: {
      status,
      notes,
      reviewedById: session.user.id,
      reviewedAt: new Date(),
    },
  });

  await prisma.user.update({
    where: { id: request.userId },
    data: {
      verificationStatus: status,
    },
  });

  return NextResponse.json(request);
}
