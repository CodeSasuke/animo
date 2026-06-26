import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";

// GET /api/vibes — List vibes (paginated, filterable)
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const mood = searchParams.get("mood");
    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = { isPublic: true };
    if (mood) {
      where.mood = mood;
    }

    const [vibes, total] = await Promise.all([
      prisma.vibe.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
        include: {
          user: {
            select: {
              id: true,
              name: true,
              username: true,
              avatarUrl: true,
            },
          },
          reactions: {
            select: {
              type: true,
              userId: true,
            },
          },
        },
      }),
      prisma.vibe.count({ where }),
    ]);

    // Transform reactions into counts
    const vibesWithCounts = vibes.map((vibe) => {
      const reactionCounts = {
        RESONATE: 0,
        HUG: 0,
        ENERGY: 0,
        FIRE: 0,
      };
      vibe.reactions.forEach((r) => {
        reactionCounts[r.type as keyof typeof reactionCounts]++;
      });

      return {
        ...vibe,
        reactions: reactionCounts,
        reactionsList: vibe.reactions,
      };
    });

    return NextResponse.json({
      vibes: vibesWithCounts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching vibes:", error);
    return NextResponse.json(
      { error: "Failed to fetch vibes" },
      { status: 500 }
    );
  }
}

// POST /api/vibes — Create a new vibe
export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { mood, emoji, color, text, photoUrl, songUrl, songTitle, songArtist, latitude, longitude, city, country } =
      await req.json();

    if (!mood || !emoji || !color) {
      return NextResponse.json(
        { error: "Mood, emoji, and color are required" },
        { status: 400 }
      );
    }

    // Create the vibe
    const vibe = await prisma.vibe.create({
      data: {
        mood,
        emoji,
        color,
        text: text || null,
        photoUrl: photoUrl || null,
        songUrl: songUrl || null,
        songTitle: songTitle || null,
        songArtist: songArtist || null,
        latitude: latitude || null,
        longitude: longitude || null,
        city: city || null,
        country: country || null,
        userId: session.user.id,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            username: true,
            avatarUrl: true,
          },
        },
      },
    });

    // Update user streak
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { lastVibeDate: true, currentStreak: true, longestStreak: true },
    });

    if (user) {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const lastVibe = user.lastVibeDate
        ? new Date(
            user.lastVibeDate.getFullYear(),
            user.lastVibeDate.getMonth(),
            user.lastVibeDate.getDate()
          )
        : null;

      let newStreak = 1;
      if (lastVibe) {
        const diffDays = Math.floor(
          (today.getTime() - lastVibe.getTime()) / (1000 * 60 * 60 * 24)
        );
        if (diffDays === 1) {
          newStreak = user.currentStreak + 1;
        } else if (diffDays === 0) {
          newStreak = user.currentStreak;
        }
      }

      await prisma.user.update({
        where: { id: session.user.id },
        data: {
          lastVibeDate: now,
          currentStreak: newStreak,
          longestStreak: Math.max(newStreak, user.longestStreak),
        },
      });
    }

    return NextResponse.json({ vibe }, { status: 201 });
  } catch (error) {
    console.error("Error creating vibe:", error);
    return NextResponse.json(
      { error: "Failed to create vibe" },
      { status: 500 }
    );
  }
}
