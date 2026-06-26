"use client";

import { useState, useEffect } from "react";
import { MOOD_CONFIG, type MoodType } from "@/lib/mood-utils";

interface VibeCardProps {
  id: string;
  mood: MoodType;
  emoji: string;
  color: string;
  text?: string | null;
  songTitle?: string | null;
  songArtist?: string | null;
  city?: string | null;
  country?: string | null;
  userName: string;
  userUsername: string;
  userAvatar?: string | null;
  createdAt: string;
  reactions: {
    RESONATE: number;
    HUG: number;
    ENERGY: number;
    FIRE: number;
  };
  userReaction?: string | null;
  onReact?: (vibeId: string, type: string) => void;
}

export default function VibeCard({
  id,
  mood,
  emoji,
  text,
  songTitle,
  songArtist,
  city,
  country,
  userName,
  userUsername,
  createdAt,
  reactions,
  userReaction,
  onReact,
}: VibeCardProps) {
  const moodConfig = MOOD_CONFIG[mood];
  const [timeAgo, setTimeAgo] = useState("");

  useEffect(() => {
    const getTimeAgo = () => {
      const now = new Date();
      const past = new Date(createdAt);
      const diffMs = now.getTime() - past.getTime();
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMins / 60);
      const diffDays = Math.floor(diffHours / 24);

      if (diffMins < 1) return "just now";
      if (diffMins < 60) return `${diffMins}m`;
      if (diffHours < 24) return `${diffHours}h`;
      return `${diffDays}d`;
    };
    setTimeAgo(getTimeAgo());
  }, [createdAt]);

  const reactionButtons = [
    { type: "RESONATE", emoji: "🫶", label: "Resonate", count: reactions.RESONATE },
    { type: "HUG", emoji: "🤗", label: "Hug", count: reactions.HUG },
    { type: "ENERGY", emoji: "⚡", label: "Energy", count: reactions.ENERGY },
    { type: "FIRE", emoji: "🔥", label: "Fire", count: reactions.FIRE },
  ];

  const location = [city, country].filter(Boolean).join(", ");

  return (
    <div
      className="vibe-card glass-card"
      id={`vibe-card-${id}`}
      style={{
        // @ts-expect-error CSS custom properties
        "--vibe-color-1": moodConfig.gradient[0],
        "--vibe-color-2": moodConfig.gradient[1],
      }}
    >
      <div
        className="vibe-card-bg"
        style={{ background: moodConfig.bgGradient, opacity: 0.08, position: "absolute", inset: 0, borderRadius: "inherit" }}
      />
      <div className="vibe-card-content">
        {/* Header */}
        <div className="flex-between" style={{ marginBottom: "var(--space-md)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-sm)" }}>
            <div
              className="avatar"
              style={{
                background: moodConfig.bgGradient,
                color: "white",
              }}
            >
              {userName.charAt(0).toUpperCase()}
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: "var(--text-sm)" }}>
                {userName}
              </div>
              <div style={{ fontSize: "var(--text-xs)", color: "var(--text-tertiary)" }}>
                @{userUsername} · {timeAgo}
              </div>
            </div>
          </div>
          <div
            className="mood-badge"
            style={{
              background: `${moodConfig.color}18`,
              color: moodConfig.color,
              border: `1px solid ${moodConfig.color}30`,
            }}
          >
            {moodConfig.emoji} {moodConfig.name}
          </div>
        </div>

        {/* Emoji & Text */}
        <div style={{ marginBottom: "var(--space-md)" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "var(--space-sm)" }}>
            {emoji}
          </div>
          {text && (
            <p style={{ fontSize: "var(--text-base)", lineHeight: 1.6 }}>
              {text}
            </p>
          )}
        </div>

        {/* Song */}
        {songTitle && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-sm)",
              padding: "var(--space-sm) var(--space-md)",
              background: "var(--bg-glass)",
              borderRadius: "var(--radius-md)",
              marginBottom: "var(--space-md)",
              fontSize: "var(--text-sm)",
            }}
          >
            <span>🎵</span>
            <div>
              <div style={{ fontWeight: 500 }}>{songTitle}</div>
              {songArtist && (
                <div style={{ color: "var(--text-tertiary)", fontSize: "var(--text-xs)" }}>
                  {songArtist}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Location */}
        {location && (
          <div
            style={{
              fontSize: "var(--text-xs)",
              color: "var(--text-tertiary)",
              marginBottom: "var(--space-md)",
              display: "flex",
              alignItems: "center",
              gap: "var(--space-xs)",
            }}
          >
            📍 {location}
          </div>
        )}

        {/* Reactions */}
        <div className="reaction-bar">
          {reactionButtons.map((btn) => (
            <button
              key={btn.type}
              className={`reaction-btn ${userReaction === btn.type ? "active" : ""}`}
              onClick={() => onReact?.(id, btn.type)}
              title={btn.label}
              id={`reaction-${btn.type.toLowerCase()}-${id}`}
            >
              <span>{btn.emoji}</span>
              {btn.count > 0 && <span>{btn.count}</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
