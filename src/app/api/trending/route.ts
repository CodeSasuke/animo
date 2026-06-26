import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/trending — Get trending mood data
export async function GET() {
  try {
    const now = new Date();
    const last24h = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const lastWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    // Get mood distribution for last 24h
    const todayMoods = await prisma.vibe.groupBy({
      by: ["mood"],
      where: { createdAt: { gte: last24h } },
      _count: { mood: true },
      orderBy: { _count: { mood: "desc" } },
    });

    // Get total vibes today
    const totalToday = await prisma.vibe.count({
      where: { createdAt: { gte: last24h } },
    });

    // Get total vibes this week
    const totalWeek = await prisma.vibe.count({
      where: { createdAt: { gte: lastWeek } },
    });

    // Get total users
    const totalUsers = await prisma.user.count();

    // Get top vibes (most reactions) from last 24h
    const topVibes = await prisma.vibe.findMany({
      where: { createdAt: { gte: last24h }, isPublic: true },
      orderBy: { vibeScore: "desc" },
      take: 5,
      include: {
        user: {
          select: { name: true, username: true, avatarUrl: true },
        },
        reactions: {
          select: { type: true },
        },
      },
    });

    // Get vibes by country
    const vibesByCountry = await prisma.vibe.groupBy({
      by: ["country"],
      where: {
        createdAt: { gte: last24h },
        country: { not: null },
      },
      _count: { country: true },
      orderBy: { _count: { country: "desc" } },
      take: 10,
    });

    // Get most used emojis
    const topEmojis = await prisma.vibe.groupBy({
      by: ["emoji"],
      where: { createdAt: { gte: last24h } },
      _count: { emoji: true },
      orderBy: { _count: { emoji: "desc" } },
      take: 10,
    });

    // Determine dominant mood
    const dominantMood = todayMoods.length > 0 ? todayMoods[0].mood : "HAPPY";

    return NextResponse.json({
      dominantMood,
      moodDistribution: todayMoods.map((m) => ({
        mood: m.mood,
        count: m._count.mood,
        percentage: totalToday > 0 ? Math.round((m._count.mood / totalToday) * 100) : 0,
      })),
      stats: {
        totalToday,
        totalWeek,
        totalUsers,
        activeCountries: vibesByCountry.length,
      },
      topVibes: topVibes.map((v) => ({
        ...v,
        reactionCount: v.reactions.length,
      })),
      vibesByCountry: vibesByCountry.map((c) => ({
        country: c.country,
        count: c._count.country,
      })),
      topEmojis: topEmojis.map((e) => ({
        emoji: e.emoji,
        count: e._count.emoji,
      })),
    });
  } catch (error) {
    console.error("Error fetching trending:", error);
    return NextResponse.json(
      { error: "Failed to fetch trending data" },
      { status: 500 }
    );
  }
}
