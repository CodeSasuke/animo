"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { MOOD_CONFIG, MOODS, type MoodType } from "@/lib/mood-utils";
import { Send, Music, MapPin, ArrowLeft, Check } from "lucide-react";

export default function PostVibePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
  const [selectedEmoji, setSelectedEmoji] = useState("");
  const [color, setColor] = useState("");
  const [text, setText] = useState("");
  const [songTitle, setSongTitle] = useState("");
  const [songArtist, setSongArtist] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [loading, setLoading] = useState(false);
  const [posted, setPosted] = useState(false);

  const handleMoodSelect = (mood: MoodType) => {
    setSelectedMood(mood);
    setColor(MOOD_CONFIG[mood].color);
    setSelectedEmoji(MOOD_CONFIG[mood].emoji);
    setStep(2);
  };

  const handleSubmit = async () => {
    if (!selectedMood || !selectedEmoji || !color) return;
    setLoading(true);

    try {
      const res = await fetch("/api/vibes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mood: selectedMood,
          emoji: selectedEmoji,
          color,
          text: text || null,
          songTitle: songTitle || null,
          songArtist: songArtist || null,
          city: city || null,
          country: country || null,
        }),
      });

      if (res.ok) {
        setPosted(true);
        setTimeout(() => router.push("/feed"), 1500);
      }
    } catch (error) {
      console.error("Failed to post vibe:", error);
    } finally {
      setLoading(false);
    }
  };

  if (posted) {
    return (
      <>
        <Navbar isLoggedIn />
        <main className="page-wrapper">
          <div
            className="flex-center page-enter"
            style={{
              minHeight: "60vh",
              flexDirection: "column",
              gap: "var(--space-lg)",
            }}
          >
            <div
              style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                background: selectedMood ? MOOD_CONFIG[selectedMood].bgGradient : "var(--brand-gradient)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                animation: "pulse 1s ease-in-out",
              }}
            >
              <Check size={36} color="white" />
            </div>
            <h2 className="heading-display heading-lg">Vibe Shared! ✨</h2>
            <p style={{ color: "var(--text-secondary)" }}>
              Your mood is now visible to the world
            </p>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar isLoggedIn />
      <main className="page-wrapper">
        <div className="container-narrow page-enter" style={{ paddingTop: "var(--space-xl)" }}>
          {/* Header */}
          <div className="flex-between" style={{ marginBottom: "var(--space-xl)" }}>
            <button
              className="btn btn-ghost"
              onClick={() => (step > 1 ? setStep(step - 1) : router.back())}
              id="post-back"
            >
              <ArrowLeft size={18} />
              Back
            </button>
            <div style={{ fontSize: "var(--text-sm)", color: "var(--text-tertiary)" }}>
              Step {step} of 2
            </div>
          </div>

          {/* Step 1: Select Mood */}
          {step === 1 && (
            <div className="page-enter">
              <h1
                className="heading-display heading-lg"
                style={{ textAlign: "center", marginBottom: "var(--space-sm)" }}
              >
                How are you <span className="text-gradient">feeling</span>?
              </h1>
              <p
                style={{
                  textAlign: "center",
                  color: "var(--text-secondary)",
                  marginBottom: "var(--space-2xl)",
                }}
              >
                Pick the mood that matches your vibe right now
              </p>

              <div className="mood-grid">
                {MOODS.map((mood) => {
                  const config = MOOD_CONFIG[mood];
                  return (
                    <button
                      key={mood}
                      className="glass-card"
                      onClick={() => handleMoodSelect(mood)}
                      id={`mood-${mood.toLowerCase()}`}
                      style={{
                        padding: "var(--space-lg)",
                        textAlign: "center",
                        cursor: "pointer",
                        background: selectedMood === mood
                          ? `${config.color}20`
                          : `${config.color}08`,
                        borderColor: selectedMood === mood
                          ? `${config.color}50`
                          : `${config.color}15`,
                        transition: "all var(--transition-base)",
                      }}
                    >
                      <div style={{ fontSize: "2rem", marginBottom: "var(--space-sm)" }}>
                        {config.emoji}
                      </div>
                      <div
                        style={{
                          fontWeight: 600,
                          fontSize: "var(--text-sm)",
                          color: config.color,
                        }}
                      >
                        {config.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 2: Customize & Post */}
          {step === 2 && selectedMood && (
            <div className="page-enter">
              <h1
                className="heading-display heading-lg"
                style={{ textAlign: "center", marginBottom: "var(--space-sm)" }}
              >
                Customize your{" "}
                <span style={{ color: MOOD_CONFIG[selectedMood].color }}>
                  {MOOD_CONFIG[selectedMood].name}
                </span>{" "}
                vibe
              </h1>
              <p
                style={{
                  textAlign: "center",
                  color: "var(--text-secondary)",
                  marginBottom: "var(--space-2xl)",
                }}
              >
                Add details to express how you feel
              </p>

              <div className="flex-col gap-lg">
                {/* Emoji Selection */}
                <div
                  className="glass-card-static"
                  style={{ padding: "var(--space-lg)" }}
                >
                  <label className="input-label" style={{ marginBottom: "var(--space-md)" }}>
                    Pick your emoji
                  </label>
                  <div
                    style={{
                      display: "flex",
                      gap: "var(--space-sm)",
                      flexWrap: "wrap",
                    }}
                  >
                    {MOOD_CONFIG[selectedMood].suggestedEmojis.map((emoji) => (
                      <button
                        key={emoji}
                        onClick={() => setSelectedEmoji(emoji)}
                        style={{
                          width: "48px",
                          height: "48px",
                          borderRadius: "var(--radius-md)",
                          border: selectedEmoji === emoji
                            ? `2px solid ${MOOD_CONFIG[selectedMood].color}`
                            : "2px solid var(--border-subtle)",
                          background: selectedEmoji === emoji
                            ? `${MOOD_CONFIG[selectedMood].color}15`
                            : "var(--bg-glass)",
                          fontSize: "1.5rem",
                          cursor: "pointer",
                          transition: "all var(--transition-fast)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Caption */}
                <div className="input-group">
                  <label htmlFor="vibe-text" className="input-label">
                    Caption (optional)
                  </label>
                  <textarea
                    id="vibe-text"
                    className="input-field"
                    placeholder="What's on your mind?"
                    value={text}
                    onChange={(e) => setText(e.target.value.slice(0, 280))}
                    maxLength={280}
                    rows={3}
                  />
                  <div
                    style={{
                      textAlign: "right",
                      fontSize: "var(--text-xs)",
                      color: "var(--text-tertiary)",
                    }}
                  >
                    {text.length}/280
                  </div>
                </div>

                {/* Song */}
                <div
                  className="glass-card-static"
                  style={{ padding: "var(--space-lg)" }}
                >
                  <label className="input-label" style={{ display: "flex", alignItems: "center", gap: "var(--space-sm)", marginBottom: "var(--space-md)" }}>
                    <Music size={16} /> Add a Song (optional)
                  </label>
                  <div style={{ display: "flex", gap: "var(--space-sm)" }}>
                    <input
                      className="input-field"
                      placeholder="Song title"
                      value={songTitle}
                      onChange={(e) => setSongTitle(e.target.value)}
                      style={{ flex: 1 }}
                    />
                    <input
                      className="input-field"
                      placeholder="Artist"
                      value={songArtist}
                      onChange={(e) => setSongArtist(e.target.value)}
                      style={{ flex: 1 }}
                    />
                  </div>
                </div>

                {/* Location */}
                <div
                  className="glass-card-static"
                  style={{ padding: "var(--space-lg)" }}
                >
                  <label className="input-label" style={{ display: "flex", alignItems: "center", gap: "var(--space-sm)", marginBottom: "var(--space-md)" }}>
                    <MapPin size={16} /> Location (optional)
                  </label>
                  <div style={{ display: "flex", gap: "var(--space-sm)" }}>
                    <input
                      className="input-field"
                      placeholder="City"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      style={{ flex: 1 }}
                    />
                    <input
                      className="input-field"
                      placeholder="Country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      style={{ flex: 1 }}
                    />
                  </div>
                </div>

                {/* Preview Card */}
                <div
                  className="glass-card-static"
                  style={{
                    padding: "var(--space-lg)",
                    background: `${MOOD_CONFIG[selectedMood].color}08`,
                    borderColor: `${MOOD_CONFIG[selectedMood].color}20`,
                  }}
                >
                  <div style={{ fontSize: "var(--text-xs)", color: "var(--text-tertiary)", marginBottom: "var(--space-sm)" }}>
                    Preview
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--space-md)" }}>
                    <div style={{ fontSize: "2.5rem" }}>{selectedEmoji}</div>
                    <div>
                      <div
                        className="mood-badge"
                        style={{
                          background: `${MOOD_CONFIG[selectedMood].color}18`,
                          color: MOOD_CONFIG[selectedMood].color,
                          border: `1px solid ${MOOD_CONFIG[selectedMood].color}30`,
                          marginBottom: "var(--space-xs)",
                        }}
                      >
                        {MOOD_CONFIG[selectedMood].emoji} {MOOD_CONFIG[selectedMood].name}
                      </div>
                      {text && <p style={{ fontSize: "var(--text-sm)" }}>{text}</p>}
                      {songTitle && (
                        <p style={{ fontSize: "var(--text-xs)", color: "var(--text-tertiary)" }}>
                          🎵 {songTitle} {songArtist && `— ${songArtist}`}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Submit */}
                <button
                  className="btn btn-primary btn-lg"
                  onClick={handleSubmit}
                  disabled={loading || !selectedEmoji}
                  id="post-submit"
                  style={{ width: "100%" }}
                >
                  {loading ? (
                    "Sharing..."
                  ) : (
                    <>
                      <Send size={18} />
                      Share Your Vibe
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
