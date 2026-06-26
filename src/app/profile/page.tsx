"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import VibeCard from "@/components/VibeCard";
import { MOOD_CONFIG, type MoodType } from "@/lib/mood-utils";
import { Flame, Calendar, Award } from "lucide-react";

interface UserProfile {
  id: string;
  name: string;
  username: string;
  bio: string | null;
  location: string | null;
  avatarUrl: string | null;
  currentStreak: number;
  longestStreak: number;
  createdAt: string;
  _count: {
    vibes: number;
    followers: number;
    following: number;
  };
}

interface VibeData {
  id: string;
  mood: MoodType;
  emoji: string;
  color: string;
  text: string | null;
  songTitle: string | null;
  songArtist: string | null;
  city: string | null;
  country: string | null;
  createdAt: string;
  user: {
    id: string;
    name: string;
    username: string;
    avatarUrl: string | null;
  };
  reactions: {
    RESONATE: number;
    HUG: number;
    ENERGY: number;
    FIRE: number;
  };
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [vibes, setVibes] = useState<VibeData[]>([]);
  const [moodBreakdown, setMoodBreakdown] = useState<Array<{ mood: MoodType; count: number }>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const [profileRes, vibesRes] = await Promise.all([
        fetch("/api/users/profile"),
        fetch("/api/vibes?limit=50"),
      ]);
      const profileData = await profileRes.json();
      const vibesData = await vibesRes.json();

      setProfile(profileData.user);
      setVibes(vibesData.vibes);

      // Calculate mood breakdown from user's vibes
      const moodMap: Record<string, number> = {};
      vibesData.vibes.forEach((v: VibeData) => {
        moodMap[v.mood] = (moodMap[v.mood] || 0) + 1;
      });
      const breakdown = Object.entries(moodMap)
        .map(([mood, count]) => ({ mood: mood as MoodType, count }))
        .sort((a, b) => b.count - a.count);
      setMoodBreakdown(breakdown);
    } catch (error) {
      console.error("Failed to fetch profile:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar isLoggedIn />
        <main className="page-wrapper">
          <div className="container flex-center" style={{ minHeight: "50vh" }}>
            <div className="skeleton" style={{ width: 200, height: 40 }} />
          </div>
        </main>
      </>
    );
  }

  if (!profile) {
    return (
      <>
        <Navbar />
        <main className="page-wrapper">
          <div className="empty-state">
            <div className="empty-state-icon">🔒</div>
            <div className="empty-state-title">Sign in to view your profile</div>
            <a href="/auth/login" className="btn btn-primary" style={{ marginTop: "var(--space-lg)" }}>
              Sign In
            </a>
          </div>
        </main>
      </>
    );
  }

  const joinDate = new Date(profile.createdAt).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <Navbar isLoggedIn />
      <main className="page-wrapper">
        <div className="container-narrow page-enter" style={{ paddingTop: "var(--space-xl)" }}>
          {/* Profile Header */}
          <div
            className="glass-card-static"
            style={{
              padding: "var(--space-2xl)",
              textAlign: "center",
              marginBottom: "var(--space-xl)",
            }}
          >
            <div
              className="avatar avatar-xl"
              style={{
                background: "var(--brand-gradient)",
                color: "white",
                margin: "0 auto var(--space-md)",
                fontSize: "var(--text-3xl)",
              }}
            >
              {profile.name.charAt(0).toUpperCase()}
            </div>
            <h1 style={{ fontSize: "var(--text-2xl)", fontWeight: 700, marginBottom: "var(--space-xs)" }}>
              {profile.name}
            </h1>
            <p style={{ color: "var(--text-secondary)", marginBottom: "var(--space-md)" }}>
              @{profile.username}
            </p>
            {profile.bio && (
              <p style={{ marginBottom: "var(--space-md)", maxWidth: "400px", margin: "0 auto var(--space-md)" }}>
                {profile.bio}
              </p>
            )}
            <div style={{ display: "flex", justifyContent: "center", gap: "var(--space-sm)", flexWrap: "wrap" }}>
              {profile.location && (
                <span
                  className="mood-badge"
                  style={{
                    background: "var(--bg-glass)",
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  📍 {profile.location}
                </span>
              )}
              <span
                className="mood-badge"
                style={{
                  background: "var(--bg-glass)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <Calendar size={12} /> Joined {joinDate}
              </span>
            </div>
          </div>

          {/* Stats Row */}
          <div className="stats-grid" style={{ marginBottom: "var(--space-xl)" }}>
            <div className="glass-card-static stat-card">
              <div className="stat-value">{profile._count.vibes}</div>
              <div className="stat-label">Vibes</div>
            </div>
            <div className="glass-card-static stat-card">
              <div className="stat-value" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "var(--space-xs)" }}>
                <span className="streak-flame">🔥</span>
                {profile.currentStreak}
              </div>
              <div className="stat-label">Day Streak</div>
            </div>
            <div className="glass-card-static stat-card">
              <div className="stat-value">{profile._count.followers}</div>
              <div className="stat-label">Followers</div>
            </div>
            <div className="glass-card-static stat-card">
              <div className="stat-value">{profile._count.following}</div>
              <div className="stat-label">Following</div>
            </div>
          </div>

          {/* Streak Banner */}
          {profile.currentStreak > 0 && (
            <div
              className="glass-card-static"
              style={{
                padding: "var(--space-lg)",
                marginBottom: "var(--space-xl)",
                background: "linear-gradient(135deg, rgba(255, 107, 0, 0.08), rgba(255, 0, 0, 0.05))",
                borderColor: "rgba(255, 107, 0, 0.2)",
                display: "flex",
                alignItems: "center",
                gap: "var(--space-md)",
              }}
            >
              <div style={{ fontSize: "2rem" }}>
                <span className="streak-flame">🔥</span>
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: "var(--text-lg)" }}>
                  {profile.currentStreak} Day Streak!
                </div>
                <div style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
                  <Award size={14} style={{ display: "inline", verticalAlign: "middle" }} />{" "}
                  Longest: {profile.longestStreak} days
                </div>
              </div>
            </div>
          )}

          {/* Mood Breakdown */}
          {moodBreakdown.length > 0 && (
            <div className="glass-card-static" style={{ padding: "var(--space-lg)", marginBottom: "var(--space-xl)" }}>
              <h3 style={{ fontSize: "var(--text-base)", fontWeight: 600, marginBottom: "var(--space-md)" }}>
                Your Mood History
              </h3>
              <div style={{ display: "flex", gap: "var(--space-sm)", flexWrap: "wrap" }}>
                {moodBreakdown.map(({ mood, count }) => {
                  const config = MOOD_CONFIG[mood];
                  return (
                    <div
                      key={mood}
                      className="mood-badge"
                      style={{
                        background: `${config.color}15`,
                        color: config.color,
                        border: `1px solid ${config.color}25`,
                      }}
                    >
                      {config.emoji} {config.name} × {count}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* User's Vibes */}
          <h3 style={{ fontSize: "var(--text-lg)", fontWeight: 600, marginBottom: "var(--space-md)" }}>
            <Flame size={18} style={{ display: "inline", verticalAlign: "middle" }} /> Recent Vibes
          </h3>
          <div className="feed-grid" style={{ marginBottom: "var(--space-2xl)" }}>
            {vibes.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">✨</div>
                <div className="empty-state-title">No vibes yet</div>
                <div className="empty-state-text">Share your first vibe!</div>
              </div>
            ) : (
              vibes.map((vibe) => (
                <VibeCard
                  key={vibe.id}
                  id={vibe.id}
                  mood={vibe.mood}
                  emoji={vibe.emoji}
                  color={vibe.color}
                  text={vibe.text}
                  songTitle={vibe.songTitle}
                  songArtist={vibe.songArtist}
                  city={vibe.city}
                  country={vibe.country}
                  userName={vibe.user.name}
                  userUsername={vibe.user.username}
                  userAvatar={vibe.user.avatarUrl}
                  createdAt={vibe.createdAt}
                  reactions={vibe.reactions}
                />
              ))
            )}
          </div>
        </div>
      </main>
    </>
  );
}
