import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";

// POST /api/vibes/[id]/react — React to a vibe
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const { type } = await req.json();

    if (!["RESONATE", "HUG", "ENERGY", "FIRE"].includes(type)) {
      return NextResponse.json(
        { error: "Invalid reaction type" },
        { status: 400 }
      );
    }

    // Check if vibe exists
    const vibe = await prisma.vibe.findUnique({ where: { id } });
    if (!vibe) {
      return NextResponse.json({ error: "Vibe not found" }, { status: 404 });
    }

    // Toggle reaction (upsert/delete)
    const existing = await prisma.reaction.findUnique({
      where: {
        vibeId_userId: {
          vibeId: id,
          userId: session.user.id,
        },
      },
    });

    if (existing) {
      if (existing.type === type) {
        // Remove reaction if same type
        await prisma.reaction.delete({ where: { id: existing.id } });
        // Decrement vibe score
        await prisma.vibe.update({
          where: { id },
          data: { vibeScore: { decrement: 1 } },
        });
        return NextResponse.json({ action: "removed", type });
      } else {
        // Update to new type
        await prisma.reaction.update({
          where: { id: existing.id },
          data: { type },
        });
        return NextResponse.json({ action: "updated", type });
      }
    } else {
      // Create new reaction
      await prisma.reaction.create({
        data: {
          type,
          vibeId: id,
          userId: session.user.id,
        },
      });
      // Increment vibe score
      await prisma.vibe.update({
        where: { id },
        data: { vibeScore: { increment: 1 } },
      });
      return NextResponse.json({ action: "created", type });
    }
  } catch (error) {
    console.error("Error reacting to vibe:", error);
    return NextResponse.json(
      { error: "Failed to react" },
      { status: 500 }
    );
  }
}
