import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();

  const existing = await prisma.verificationRequest.findUnique({
    where: { userId: session.user.id },
  });

  if (existing) {
    return NextResponse.json(
      { error: "Verification request already exists" },
      { status: 409 }
    );
  }

  const request = await prisma.verificationRequest.create({
    data: {
      userId: session.user.id,
      documentsUrl: body.documents || [],
    },
  });

  await prisma.user.update({
    where: { id: session.user.id },
    data: { verificationStatus: "PENDING" },
  });

  return NextResponse.json(request, { status: 201 });
}
