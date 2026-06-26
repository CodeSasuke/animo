"use client";

import { useState, useEffect, useCallback } from "react";
import Navbar from "@/components/Navbar";
import VibeCard from "@/components/VibeCard";
import { MOOD_CONFIG, MOODS, type MoodType } from "@/lib/mood-utils";
import { Loader2 } from "lucide-react";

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
  reactionsList?: Array<{ type: string; userId: string }>;
}

export default function FeedPage() {
  const [vibes, setVibes] = useState<VibeData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchVibes = useCallback(async (pageNum: number, mood: MoodType | null, append: boolean = false) => {
    try {
      const params = new URLSearchParams({
        page: pageNum.toString(),
        limit: "15",
      });
      if (mood) params.set("mood", mood);

      const res = await fetch(`/api/vibes?${params}`);
      const data = await res.json();

      if (append) {
        setVibes((prev) => [...prev, ...data.vibes]);
      } else {
        setVibes(data.vibes);
      }
      setHasMore(pageNum < data.pagination.totalPages);
    } catch (error) {
      console.error("Failed to fetch vibes:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    setPage(1);
    fetchVibes(1, selectedMood);
  }, [selectedMood, fetchVibes]);

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchVibes(nextPage, selectedMood, true);
  };

  const handleReact = async (vibeId: string, type: string) => {
    try {
      await fetch(`/api/vibes/${vibeId}/react`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type }),
      });
      // Refetch to update counts
      fetchVibes(1, selectedMood);
    } catch (error) {
      console.error("Failed to react:", error);
    }
  };

  return (
    <>
      <Navbar isLoggedIn />
      <main className="page-wrapper">
        <div className="container page-enter" style={{ paddingTop: "var(--space-xl)" }}>
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "var(--space-xl)" }}>
            <h1 className="heading-display heading-lg" style={{ marginBottom: "var(--space-sm)" }}>
              Animo <span className="text-gradient">Feed</span>
            </h1>
            <p style={{ color: "var(--text-secondary)" }}>
              See what the world is feeling right now
            </p>
          </div>

          {/* Mood Filter */}
          <div
            style={{
              display: "flex",
              gap: "var(--space-xs)",
              overflowX: "auto",
              paddingBottom: "var(--space-md)",
              marginBottom: "var(--space-lg)",
              maxWidth: "var(--content-width)",
              margin: "0 auto var(--space-lg)",
              scrollbarWidth: "none",
            }}
          >
            <button
              className={`btn btn-sm ${!selectedMood ? "btn-primary" : "btn-secondary"}`}
              onClick={() => setSelectedMood(null)}
              id="filter-all"
            >
              All Vibes
            </button>
            {MOODS.map((mood) => (
              <button
                key={mood}
                className={`btn btn-sm ${selectedMood === mood ? "btn-primary" : "btn-secondary"}`}
                onClick={() => setSelectedMood(mood)}
                id={`filter-${mood.toLowerCase()}`}
                style={
                  selectedMood === mood
                    ? { background: MOOD_CONFIG[mood].bgGradient }
                    : {}
                }
              >
                {MOOD_CONFIG[mood].emoji} {MOOD_CONFIG[mood].name}
              </button>
            ))}
          </div>

          {/* Feed */}
          {loading ? (
            <div className="flex-center" style={{ padding: "var(--space-4xl)" }}>
              <Loader2 size={32} className="text-gradient" style={{ animation: "spin 1s linear infinite" }} />
            </div>
          ) : vibes.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                {selectedMood ? MOOD_CONFIG[selectedMood].emoji : "✨"}
              </div>
              <div className="empty-state-title">
                {selectedMood
                  ? `No ${MOOD_CONFIG[selectedMood].name} vibes yet`
                  : "No vibes yet"}
              </div>
              <div className="empty-state-text">
                Be the first to share your vibe with the world!
              </div>
            </div>
          ) : (
            <div className="feed-grid">
              {vibes.map((vibe) => (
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
                  onReact={handleReact}
                />
              ))}

              {hasMore && (
                <div className="flex-center" style={{ padding: "var(--space-lg)" }}>
                  <button className="btn btn-secondary" onClick={loadMore} id="load-more">
                    Load More Vibes
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <style jsx>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
}
