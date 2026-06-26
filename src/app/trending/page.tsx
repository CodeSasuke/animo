"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { MOOD_CONFIG, type MoodType } from "@/lib/mood-utils";
import { TrendingUp, Globe, Users, BarChart3 } from "lucide-react";

interface TrendingData {
  dominantMood: MoodType;
  moodDistribution: Array<{ mood: MoodType; count: number; percentage: number }>;
  stats: { totalToday: number; totalWeek: number; totalUsers: number; activeCountries: number };
  topEmojis: Array<{ emoji: string; count: number }>;
  vibesByCountry: Array<{ country: string | null; count: number }>;
}

export default function TrendingPage() {
  const [data, setData] = useState<TrendingData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrending();
  }, []);

  const fetchTrending = async () => {
    try {
      const res = await fetch("/api/trending");
      const json = await res.json();
      setData(json);
    } catch (error) {
      console.error("Failed to fetch trending:", error);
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

  if (!data) return null;

  const dominantConfig = MOOD_CONFIG[data.dominantMood];
  const maxMoodCount = data.moodDistribution.length > 0
    ? Math.max(...data.moodDistribution.map((m) => m.count))
    : 1;

  return (
    <>
      <Navbar isLoggedIn />
      <main className="page-wrapper">
        <div className="container page-enter" style={{ paddingTop: "var(--space-xl)" }}>
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "var(--space-2xl)" }}>
            <h1 className="heading-display heading-lg" style={{ marginBottom: "var(--space-sm)" }}>
              <TrendingUp size={28} style={{ display: "inline", verticalAlign: "middle" }} />{" "}
              Trending <span className="text-gradient">Animos</span>
            </h1>
            <p style={{ color: "var(--text-secondary)" }}>
              What the world is feeling right now
            </p>
          </div>

          {/* Dominant Mood Hero */}
          <div
            className="glass-card-static"
            style={{
              padding: "var(--space-2xl)",
              textAlign: "center",
              marginBottom: "var(--space-xl)",
              background: `${dominantConfig.color}08`,
              borderColor: `${dominantConfig.color}20`,
              maxWidth: "var(--content-width)",
              margin: "0 auto var(--space-xl)",
            }}
          >
            <div style={{ fontSize: "var(--text-xs)", color: "var(--text-tertiary)", marginBottom: "var(--space-sm)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              🌍 The world is feeling
            </div>
            <div style={{ fontSize: "4rem", marginBottom: "var(--space-sm)" }}>
              {dominantConfig.emoji}
            </div>
            <h2
              className="heading-display"
              style={{
                fontSize: "var(--text-4xl)",
                color: dominantConfig.color,
                marginBottom: "var(--space-sm)",
              }}
            >
              {dominantConfig.name}
            </h2>
            <p style={{ color: "var(--text-secondary)" }}>{dominantConfig.description}</p>
          </div>

          {/* Stats Grid */}
          <div className="stats-grid" style={{ maxWidth: "var(--content-width)", margin: "0 auto var(--space-2xl)" }}>
            {[
              { icon: <BarChart3 size={20} />, value: data.stats.totalToday.toLocaleString(), label: "Animos Today" },
              { icon: <TrendingUp size={20} />, value: data.stats.totalWeek.toLocaleString(), label: "This Week" },
              { icon: <Users size={20} />, value: data.stats.totalUsers.toLocaleString(), label: "Users" },
              { icon: <Globe size={20} />, value: data.stats.activeCountries.toString(), label: "Countries" },
            ].map((stat, i) => (
              <div key={i} className="glass-card-static stat-card">
                <div style={{ color: "var(--text-tertiary)", marginBottom: "var(--space-sm)" }}>
                  {stat.icon}
                </div>
                <div className="stat-value text-gradient">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Mood Distribution */}
          <div
            className="glass-card-static"
            style={{
              padding: "var(--space-xl)",
              marginBottom: "var(--space-xl)",
              maxWidth: "var(--content-width)",
              margin: "0 auto var(--space-xl)",
            }}
          >
            <h3
              style={{
                fontSize: "var(--text-lg)",
                fontWeight: 600,
                marginBottom: "var(--space-lg)",
              }}
            >
              Mood Distribution (24h)
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-md)" }}>
              {data.moodDistribution.map((item) => {
                const config = MOOD_CONFIG[item.mood];
                const barWidth = (item.count / maxMoodCount) * 100;
                return (
                  <div key={item.mood}>
                    <div className="flex-between" style={{ marginBottom: "var(--space-xs)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-sm)", fontSize: "var(--text-sm)" }}>
                        <span>{config.emoji}</span>
                        <span style={{ fontWeight: 500 }}>{config.name}</span>
                      </div>
                      <div style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
                        {item.count} ({item.percentage}%)
                      </div>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${barWidth}%`,
                          background: config.bgGradient,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Two Column: Top Emojis & Top Countries */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "var(--space-lg)",
              maxWidth: "var(--content-width)",
              margin: "0 auto var(--space-2xl)",
            }}
          >
            {/* Top Emojis */}
            <div className="glass-card-static" style={{ padding: "var(--space-lg)" }}>
              <h3 style={{ fontSize: "var(--text-base)", fontWeight: 600, marginBottom: "var(--space-md)" }}>
                🔥 Top Emojis
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-sm)" }}>
                {data.topEmojis.slice(0, 5).map((item, i) => (
                  <div key={i} className="flex-between">
                    <div style={{ display: "flex", alignItems: "center", gap: "var(--space-sm)" }}>
                      <span style={{ fontSize: "var(--text-sm)", color: "var(--text-tertiary)", width: "20px" }}>
                        #{i + 1}
                      </span>
                      <span style={{ fontSize: "1.5rem" }}>{item.emoji}</span>
                    </div>
                    <span style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
                      {item.count}
                    </span>
                  </div>
                ))}
                {data.topEmojis.length === 0 && (
                  <p style={{ color: "var(--text-tertiary)", fontSize: "var(--text-sm)" }}>
                    No data yet
                  </p>
                )}
              </div>
            </div>

            {/* Top Countries */}
            <div className="glass-card-static" style={{ padding: "var(--space-lg)" }}>
              <h3 style={{ fontSize: "var(--text-base)", fontWeight: 600, marginBottom: "var(--space-md)" }}>
                🌍 Top Countries
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-sm)" }}>
                {data.vibesByCountry.slice(0, 5).map((item, i) => (
                  <div key={i} className="flex-between">
                    <div style={{ display: "flex", alignItems: "center", gap: "var(--space-sm)" }}>
                      <span style={{ fontSize: "var(--text-sm)", color: "var(--text-tertiary)", width: "20px" }}>
                        #{i + 1}
                      </span>
                      <span style={{ fontSize: "var(--text-sm)", fontWeight: 500 }}>
                        {item.country || "Unknown"}
                      </span>
                    </div>
                    <span style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
                      {item.count}
                    </span>
                  </div>
                ))}
                {data.vibesByCountry.length === 0 && (
                  <p style={{ color: "var(--text-tertiary)", fontSize: "var(--text-sm)" }}>
                    No data yet
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
