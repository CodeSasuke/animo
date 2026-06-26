"use client";

import Link from "next/link";
import { ArrowRight, Globe, Users, Flame, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import VibeGlobe from "@/components/VibeGlobe";
import { MOOD_CONFIG, MOODS } from "@/lib/mood-utils";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [vibeCount, setVibeCount] = useState(12847);
  const [floatingEmojis, setFloatingEmojis] = useState<Array<{id: number; emoji: string; left: number; delay: number; duration: number}>>([]);

  useEffect(() => {
    // Simulate live vibe counter
    const interval = setInterval(() => {
      setVibeCount((prev) => prev + Math.floor(Math.random() * 3) + 1);
    }, 3000);

    // Generate floating emojis
    const emojis = MOODS.map((mood) => MOOD_CONFIG[mood].emoji);
    const generated = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      left: Math.random() * 100,
      delay: Math.random() * 10,
      duration: Math.random() * 10 + 15,
    }));
    setFloatingEmojis(generated);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Navbar />
      <main>
        {/* Floating Emojis */}
        <div className="floating-emojis" aria-hidden="true">
          {floatingEmojis.map((item) => (
            <span
              key={item.id}
              className="floating-emoji"
              style={{
                left: `${item.left}%`,
                animationDelay: `${item.delay}s`,
                animationDuration: `${item.duration}s`,
              }}
            >
              {item.emoji}
            </span>
          ))}
        </div>

        {/* Hero Section */}
        <section
          id="hero"
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",
            padding: "var(--space-4xl) var(--space-lg)",
          }}
        >
          <div
            style={{
              maxWidth: "var(--max-width)",
              width: "100%",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "var(--space-3xl)",
              alignItems: "center",
            }}
          >
            {/* Left: Text */}
            <div className="page-enter">
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "var(--space-sm)",
                  padding: "var(--space-xs) var(--space-md)",
                  background: "var(--bg-glass)",
                  borderRadius: "var(--radius-full)",
                  border: "1px solid var(--border-subtle)",
                  marginBottom: "var(--space-lg)",
                  fontSize: "var(--text-sm)",
                  color: "var(--text-secondary)",
                }}
              >
                <span className="pulse-dot" />
                <span>{vibeCount.toLocaleString()} animos shared worldwide</span>
              </div>

              <h1
                className="heading-display"
                style={{
                  fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                  marginBottom: "var(--space-lg)",
                  lineHeight: 1.1,
                }}
              >
                Share Your{" "}
                <span className="text-gradient">Vibe.</span>
                <br />
                Find Your{" "}
                <span className="text-gradient">People.</span>
              </h1>

              <p
                style={{
                  fontSize: "var(--text-lg)",
                  color: "var(--text-secondary)",
                  maxWidth: "480px",
                  marginBottom: "var(--space-xl)",
                  lineHeight: 1.7,
                }}
              >
                Post your mood. See the world&apos;s feelings in real-time. 
                Get matched with people who feel the same way — anywhere on the planet.
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "var(--space-md)",
                  flexWrap: "wrap",
                }}
              >
                <Link href="/auth/register" className="btn btn-primary btn-lg" id="hero-cta">
                  <Sparkles size={20} />
                  Share Your Vibe
                  <ArrowRight size={18} />
                </Link>
                <Link href="/feed" className="btn btn-secondary btn-lg" id="hero-explore">
                  Explore Vibes
                </Link>
              </div>

              {/* Mood pills preview */}
              <div
                style={{
                  display: "flex",
                  gap: "var(--space-sm)",
                  marginTop: "var(--space-2xl)",
                  flexWrap: "wrap",
                }}
              >
                {MOODS.slice(0, 6).map((mood) => (
                  <span
                    key={mood}
                    className="mood-badge"
                    style={{
                      background: `${MOOD_CONFIG[mood].color}15`,
                      color: MOOD_CONFIG[mood].color,
                      border: `1px solid ${MOOD_CONFIG[mood].color}25`,
                    }}
                  >
                    {MOOD_CONFIG[mood].emoji} {MOOD_CONFIG[mood].name}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Globe Visualization */}
            <div
              style={{
                position: "relative",
                height: "500px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <VibeGlobe />
              {/* Overlay stats */}
              <div
                style={{
                  position: "absolute",
                  bottom: "var(--space-xl)",
                  left: "50%",
                  transform: "translateX(-50%)",
                  display: "flex",
                  gap: "var(--space-md)",
                }}
              >
                {[
                  { icon: "🌍", label: "Countries", value: "190+" },
                  { icon: "💜", label: "Active Now", value: "2.4K" },
                  { icon: "🔥", label: "Vibes Today", value: "48K" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="glass-card-static"
                    style={{
                      padding: "var(--space-sm) var(--space-md)",
                      textAlign: "center",
                      minWidth: "80px",
                    }}
                  >
                    <div style={{ fontSize: "var(--text-lg)" }}>{stat.icon}</div>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: "var(--text-sm)",
                        fontFamily: "var(--font-display)",
                      }}
                    >
                      {stat.value}
                    </div>
                    <div
                      style={{
                        fontSize: "var(--text-xs)",
                        color: "var(--text-tertiary)",
                      }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section
          id="features"
          style={{
            padding: "var(--space-4xl) var(--space-lg)",
            maxWidth: "var(--max-width)",
            margin: "0 auto",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "var(--space-3xl)" }}>
            <h2
              className="heading-display heading-xl"
              style={{ marginBottom: "var(--space-md)" }}
            >
              How It <span className="text-gradient">Works</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", maxWidth: "500px", margin: "0 auto" }}>
              Three steps to connect with the world through feelings
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "var(--space-lg)",
            }}
          >
            {[
              {
                icon: <Sparkles size={28} />,
                title: "Post Your Vibe",
                description:
                  "Pick your mood, choose an emoji, add a caption. Share what you're feeling right now with the world.",
                gradient: "linear-gradient(135deg, #6C63FF20, #A855F720)",
              },
              {
                icon: <Globe size={28} />,
                title: "See the World's Mood",
                description:
                  "Watch the global vibe map light up in real-time. See trending moods across cities and countries.",
                gradient: "linear-gradient(135deg, #10B98120, #0891B220)",
              },
              {
                icon: <Users size={28} />,
                title: "Find Your People",
                description:
                  "Get matched with people feeling the same way. Build connections across borders through shared emotions.",
                gradient: "linear-gradient(135deg, #F472B620, #BE185D20)",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="glass-card"
                style={{
                  padding: "var(--space-xl)",
                  background: feature.gradient,
                }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "var(--radius-lg)",
                    background: "var(--bg-glass-active)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "var(--space-lg)",
                    color: "var(--text-primary)",
                  }}
                >
                  {feature.icon}
                </div>
                <h3
                  style={{
                    fontSize: "var(--text-xl)",
                    fontWeight: 600,
                    marginBottom: "var(--space-sm)",
                  }}
                >
                  {feature.title}
                </h3>
                <p style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Live Moods Preview */}
        <section
          id="moods-preview"
          style={{
            padding: "var(--space-4xl) var(--space-lg)",
            maxWidth: "var(--max-width)",
            margin: "0 auto",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "var(--space-2xl)" }}>
            <h2
              className="heading-display heading-lg"
              style={{ marginBottom: "var(--space-md)" }}
            >
              12 Moods. Infinite <span className="text-gradient">Connections.</span>
            </h2>
          </div>

          <div className="mood-grid">
            {MOODS.map((mood) => {
              const config = MOOD_CONFIG[mood];
              return (
                <div
                  key={mood}
                  className="glass-card"
                  style={{
                    padding: "var(--space-lg)",
                    textAlign: "center",
                    cursor: "pointer",
                    background: `${config.color}08`,
                    borderColor: `${config.color}15`,
                  }}
                >
                  <div style={{ fontSize: "2rem", marginBottom: "var(--space-sm)" }}>
                    {config.emoji}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: "var(--text-sm)" }}>
                    {config.name}
                  </div>
                  <div
                    style={{
                      fontSize: "var(--text-xs)",
                      color: "var(--text-tertiary)",
                      marginTop: "var(--space-xs)",
                    }}
                  >
                    {config.description}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA Section */}
        <section
          id="cta"
          style={{
            padding: "var(--space-4xl) var(--space-lg)",
            textAlign: "center",
          }}
        >
          <div
            className="glass-card-static"
            style={{
              maxWidth: "600px",
              margin: "0 auto",
              padding: "var(--space-3xl)",
              background: "linear-gradient(135deg, rgba(108, 99, 255, 0.08), rgba(168, 85, 247, 0.08))",
            }}
          >
            <div style={{ fontSize: "3rem", marginBottom: "var(--space-md)" }}>
              ✨
            </div>
            <h2
              className="heading-display heading-lg"
              style={{ marginBottom: "var(--space-md)" }}
            >
              Ready to Share Your Vibe?
            </h2>
            <p
              style={{
                color: "var(--text-secondary)",
                marginBottom: "var(--space-xl)",
                maxWidth: "400px",
                margin: "0 auto var(--space-xl)",
              }}
            >
              Join thousands of people sharing their feelings and finding connection worldwide.
            </p>
            <Link href="/auth/register" className="btn btn-primary btn-lg" id="cta-join">
              <Flame size={20} />
              Get Started — It&apos;s Free
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer
          style={{
            padding: "var(--space-xl) var(--space-lg)",
            borderTop: "1px solid var(--border-subtle)",
            textAlign: "center",
            color: "var(--text-tertiary)",
            fontSize: "var(--text-sm)",
          }}
        >
          <p>
            Animo · Built with 💜 for the AWS x Vercel Hackathon · Powered by Aurora DSQL
          </p>
        </footer>
      </main>
    </>
  );
}
