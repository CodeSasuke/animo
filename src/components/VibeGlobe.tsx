"use client";

import { useEffect, useRef } from "react";
import { MOOD_CONFIG, MOODS, type MoodType } from "@/lib/mood-utils";

export default function VibeGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
      alpha: number;
      life: number;
      maxLife: number;
      mood: MoodType;
    }

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resize();
    window.addEventListener("resize", resize);

    const createParticle = (): Particle => {
      const mood = MOODS[Math.floor(Math.random() * MOODS.length)];
      const config = MOOD_CONFIG[mood];
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      const centerX = w / 2;
      const centerY = h / 2;
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.random() * Math.min(w, h) * 0.35;

      return {
        x: centerX + Math.cos(angle) * distance,
        y: centerY + Math.sin(angle) * distance,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 3 + 1.5,
        color: config.color,
        alpha: 0,
        life: 0,
        maxLife: Math.random() * 200 + 100,
        mood,
      };
    };

    // Initialize particles
    for (let i = 0; i < 60; i++) {
      const p = createParticle();
      p.life = Math.random() * p.maxLife;
      p.alpha = Math.sin((p.life / p.maxLife) * Math.PI) * 0.6;
      particles.push(p);
    }

    const animate = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      // Draw subtle globe outline
      const centerX = w / 2;
      const centerY = h / 2;
      const globeRadius = Math.min(w, h) * 0.32;

      ctx.beginPath();
      ctx.arc(centerX, centerY, globeRadius, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(108, 99, 255, 0.08)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Draw latitude lines
      for (let i = 1; i <= 3; i++) {
        const r = globeRadius * (i / 4);
        ctx.beginPath();
        ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(108, 99, 255, ${0.03 + i * 0.01})`;
        ctx.stroke();
      }

      // Update and draw particles
      particles.forEach((p, index) => {
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha = Math.sin((p.life / p.maxLife) * Math.PI) * 0.6;

        if (p.life >= p.maxLife) {
          particles[index] = createParticle();
          return;
        }

        // Draw glow
        const gradient = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          p.radius * 4
        );
        gradient.addColorStop(0, `${p.color}${Math.floor(p.alpha * 40).toString(16).padStart(2, '0')}`);
        gradient.addColorStop(1, "transparent");

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 4, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Draw core
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${Math.floor(p.alpha * 255).toString(16).padStart(2, '0')}`;
        ctx.fill();
      });

      // Draw connections between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 80) {
            const alpha = (1 - dist / 80) * 0.08 * Math.min(particles[i].alpha, particles[j].alpha);
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(108, 99, 255, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="vibe-globe"
      style={{
        width: "100%",
        height: "100%",
        display: "block",
      }}
    />
  );
}
