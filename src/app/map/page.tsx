"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Navbar from "@/components/Navbar";
import { MOOD_CONFIG, getMoodConfig, type MoodType } from "@/lib/mood-utils";

interface MapVibe {
  id: string;
  mood: MoodType;
  emoji: string;
  latitude: number;
  longitude: number;
  city: string | null;
  country: string | null;
  text: string | null;
  user: { name: string; username: string };
}

// Simple Mercator projection
function project(lat: number, lon: number, width: number, height: number) {
  const x = ((lon + 180) / 360) * width;
  const latRad = (lat * Math.PI) / 180;
  const mercN = Math.log(Math.tan(Math.PI / 4 + latRad / 2));
  const y = height / 2 - (mercN / Math.PI) * (height / 2);
  return { x, y };
}

export default function MapPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [vibes, setVibes] = useState<MapVibe[]>([]);
  const [dominantMood, setDominantMood] = useState<MoodType>("HAPPY");
  const [stats, setStats] = useState({ totalToday: 0, activeCountries: 0 });
  const [hoveredVibe, setHoveredVibe] = useState<MapVibe | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    fetchMapData();
    const interval = setInterval(fetchMapData, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchMapData = async () => {
    try {
      // Fetch vibes with location
      const vibesRes = await fetch("/api/vibes?limit=100");
      const vibesData = await vibesRes.json();
      const locatedVibes = vibesData.vibes.filter(
        (v: MapVibe) => v.latitude && v.longitude
      );
      setVibes(locatedVibes);

      // Fetch trending for dominant mood
      const trendRes = await fetch("/api/trending");
      const trendData = await trendRes.json();
      setDominantMood(trendData.dominantMood);
      setStats({
        totalToday: trendData.stats.totalToday,
        activeCountries: trendData.stats.activeCountries,
      });
    } catch (error) {
      console.error("Failed to fetch map data:", error);
    }
  };

  const drawMap = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    // Background
    ctx.fillStyle = "rgba(10, 10, 15, 0.3)";
    ctx.fillRect(0, 0, w, h);

    // Draw grid lines
    ctx.strokeStyle = "rgba(108, 99, 255, 0.05)";
    ctx.lineWidth = 0.5;
    for (let i = 0; i < 18; i++) {
      const x = (i / 18) * w;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let i = 0; i < 9; i++) {
      const y = (i / 9) * h;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Draw continent outlines (simplified dots)
    const continentPoints = [
      // North America
      { lat: 40, lon: -100 }, { lat: 45, lon: -95 }, { lat: 50, lon: -90 },
      { lat: 35, lon: -85 }, { lat: 30, lon: -95 }, { lat: 25, lon: -100 },
      { lat: 48, lon: -120 }, { lat: 55, lon: -110 }, { lat: 60, lon: -100 },
      { lat: 38, lon: -122 }, { lat: 34, lon: -118 }, { lat: 41, lon: -74 },
      // Europe
      { lat: 48, lon: 2 }, { lat: 52, lon: 13 }, { lat: 40, lon: -4 },
      { lat: 42, lon: 12 }, { lat: 55, lon: 37 }, { lat: 59, lon: 18 },
      { lat: 51, lon: 0 }, { lat: 50, lon: 14 }, { lat: 47, lon: 8 },
      // Asia
      { lat: 35, lon: 139 }, { lat: 37, lon: 127 }, { lat: 39, lon: 116 },
      { lat: 31, lon: 121 }, { lat: 22, lon: 114 }, { lat: 13, lon: 100 },
      { lat: 19, lon: 73 }, { lat: 28, lon: 77 }, { lat: 1, lon: 104 },
      // South America
      { lat: -23, lon: -43 }, { lat: -34, lon: -58 }, { lat: -12, lon: -77 },
      { lat: -33, lon: -71 }, { lat: 4, lon: -74 }, { lat: -16, lon: -48 },
      // Africa
      { lat: 30, lon: 31 }, { lat: -1, lon: 37 }, { lat: -34, lon: 18 },
      { lat: 6, lon: 3 }, { lat: 34, lon: -6 }, { lat: 9, lon: 39 },
      // Oceania
      { lat: -34, lon: 151 }, { lat: -37, lon: 145 }, { lat: -28, lon: 153 },
      { lat: -42, lon: 174 }, { lat: -36, lon: 175 },
    ];

    continentPoints.forEach((point) => {
      const { x, y } = project(point.lat, point.lon, w, h);
      ctx.beginPath();
      ctx.arc(x, y, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(108, 99, 255, 0.12)";
      ctx.fill();
    });

    // Draw vibe dots
    const time = Date.now() / 1000;
    vibes.forEach((vibe, i) => {
      const { x, y } = project(vibe.latitude, vibe.longitude, w, h);
      const config = getMoodConfig(vibe.mood);
      const pulseScale = 1 + Math.sin(time * 2 + i) * 0.15;

      // Outer glow
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, 16 * pulseScale);
      gradient.addColorStop(0, config.color + "40");
      gradient.addColorStop(1, "transparent");
      ctx.beginPath();
      ctx.arc(x, y, 16 * pulseScale, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      // Inner dot
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = config.color;
      ctx.fill();

      // Emoji label
      ctx.font = "12px sans-serif";
      ctx.fillText(vibe.emoji, x + 6, y - 6);
    });
  }, [vibes]);

  useEffect(() => {
    let animId: number;
    const animate = () => {
      drawMap();
      animId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animId);
  }, [drawMap]);

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    const found = vibes.find((vibe) => {
      const { x, y } = project(
        vibe.latitude,
        vibe.longitude,
        canvas.offsetWidth,
        canvas.offsetHeight
      );
      return Math.abs(mx - x) < 15 && Math.abs(my - y) < 15;
    });

    setHoveredVibe(found || null);
    setTooltipPos({ x: e.clientX, y: e.clientY });
  };

  const moodConfig = MOOD_CONFIG[dominantMood];

  return (
    <>
      <Navbar isLoggedIn />
      <main className="page-wrapper" style={{ padding: 0, paddingTop: "var(--nav-height)" }}>
        {/* Map Header Overlay */}
        <div
          style={{
            position: "absolute",
            top: "calc(var(--nav-height) + var(--space-lg))",
            left: "var(--space-lg)",
            zIndex: 5,
            display: "flex",
            flexDirection: "column",
            gap: "var(--space-md)",
          }}
        >
          <div className="glass-card-static" style={{ padding: "var(--space-lg)" }}>
            <div style={{ fontSize: "var(--text-xs)", color: "var(--text-tertiary)", marginBottom: "var(--space-xs)" }}>
              🌍 The world is feeling
            </div>
            <div
              style={{
                fontSize: "var(--text-2xl)",
                fontWeight: 700,
                fontFamily: "var(--font-display)",
                color: moodConfig.color,
                display: "flex",
                alignItems: "center",
                gap: "var(--space-sm)",
              }}
            >
              {moodConfig.emoji} {moodConfig.name}
            </div>
          </div>

          <div className="glass-card-static" style={{ padding: "var(--space-md)" }}>
            <div style={{ display: "flex", gap: "var(--space-lg)" }}>
              <div>
                <div style={{ fontSize: "var(--text-xl)", fontWeight: 700, fontFamily: "var(--font-display)" }}>
                  {stats.totalToday.toLocaleString()}
                </div>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--text-tertiary)" }}>
                  Vibes today
                </div>
              </div>
              <div>
                <div style={{ fontSize: "var(--text-xl)", fontWeight: 700, fontFamily: "var(--font-display)" }}>
                  {stats.activeCountries}
                </div>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--text-tertiary)" }}>
                  Countries
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div
          className="glass-card-static"
          style={{
            position: "absolute",
            bottom: "calc(var(--bottom-nav-height) + var(--space-lg))",
            right: "var(--space-lg)",
            zIndex: 5,
            padding: "var(--space-md)",
            display: "flex",
            flexWrap: "wrap",
            gap: "var(--space-sm)",
            maxWidth: "320px",
          }}
        >
          {(["HAPPY", "CHILL", "ENERGETIC", "SAD", "CREATIVE", "ROMANTIC"] as MoodType[]).map(
            (mood) => (
              <div
                key={mood}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--space-xs)",
                  fontSize: "var(--text-xs)",
                }}
              >
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: MOOD_CONFIG[mood].color,
                  }}
                />
                {MOOD_CONFIG[mood].name}
              </div>
            )
          )}
        </div>

        {/* Canvas Map */}
        <canvas
          ref={canvasRef}
          onMouseMove={handleCanvasMouseMove}
          id="global-vibe-map"
          style={{
            width: "100%",
            height: "calc(100vh - var(--nav-height))",
            display: "block",
            cursor: hoveredVibe ? "pointer" : "default",
          }}
        />

        {/* Tooltip */}
        {hoveredVibe && (
          <div
            className="glass-card-static"
            style={{
              position: "fixed",
              left: tooltipPos.x + 16,
              top: tooltipPos.y - 40,
              padding: "var(--space-sm) var(--space-md)",
              zIndex: 10,
              pointerEvents: "none",
              fontSize: "var(--text-sm)",
              whiteSpace: "nowrap",
            }}
          >
            <div style={{ fontWeight: 600 }}>
              {hoveredVibe.emoji}{" "}
              {MOOD_CONFIG[hoveredVibe.mood].name} — @{hoveredVibe.user.username}
            </div>
            {hoveredVibe.city && (
              <div style={{ fontSize: "var(--text-xs)", color: "var(--text-tertiary)" }}>
                📍 {hoveredVibe.city}, {hoveredVibe.country}
              </div>
            )}
          </div>
        )}
      </main>
    </>
  );
}
