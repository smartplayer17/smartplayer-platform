"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

interface SnowfallOverlayProps {
  enabled: boolean;
}

interface Flake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftX: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  opacity: number;
  angle: number;
  spin: number;
  kind: "dot" | "crystal";
}

function drawCrystal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  angle: number,
  opacity: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  // Subtle sky-blue outline/shadow so flakes remain visible on both white & dark sections
  ctx.shadowColor = `rgba(0, 152, 255, ${opacity * 0.45})`;
  ctx.shadowBlur = 4;
  ctx.strokeStyle = `rgba(220, 242, 255, ${opacity})`;
  ctx.lineWidth = Math.max(1, r * 0.16);
  ctx.lineCap = "round";

  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r);
    // Small side branches
    const branchY = -r * 0.58;
    const branchLen = r * 0.32;
    ctx.moveTo(0, branchY);
    ctx.lineTo(-branchLen * 0.7, branchY - branchLen * 0.7);
    ctx.moveTo(0, branchY);
    ctx.lineTo(branchLen * 0.7, branchY - branchLen * 0.7);
    ctx.stroke();
  }

  // Crisp bright center
  ctx.beginPath();
  ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, opacity + 0.15)})`;
  ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export const SnowfallOverlay: React.FC<SnowfallOverlayProps> = ({ enabled }) => {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const isAdminRoute = Boolean(pathname && pathname.includes("/admin"));
  const shouldRender = enabled && !isAdminRoute;

  useEffect(() => {
    if (!shouldRender) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let flakes: Flake[] = [];
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let paused = document.hidden;

    const createFlake = (randomY: boolean): Flake => {
      const isCrystal = Math.random() < 0.28;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -12 - Math.random() * 20,
        radius: isCrystal ? 4.5 + Math.random() * 4.5 : 1.6 + Math.random() * 2.4,
        speedY: isCrystal ? 22 + Math.random() * 24 : 26 + Math.random() * 34,
        driftX: (Math.random() - 0.5) * 12,
        swayAmp: 12 + Math.random() * 22,
        swayFreq: 0.4 + Math.random() * 0.7,
        phase: Math.random() * Math.PI * 2,
        opacity: isCrystal ? 0.5 + Math.random() * 0.35 : 0.42 + Math.random() * 0.43,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.8,
        kind: isCrystal ? "crystal" : "dot",
      };
    };

    const initFlakes = () => {
      const targetCount = width < 768 ? 36 : 64;
      flakes = Array.from({ length: targetCount }, () => createFlake(true));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 768 ? 36 : 64;
      if (flakes.length === 0) {
        initFlakes();
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      } else {
        while (flakes.length < targetCount) {
          flakes.push(createFlake(true));
        }
      }
    };

    const render = (now: number) => {
      if (paused) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY * dt;
        f.x += f.driftX * dt + Math.sin(elapsed * f.swayFreq + f.phase) * f.swayAmp * dt;
        f.angle += f.spin * dt;

        if (f.y > height + 16) {
          flakes[i] = createFlake(false);
          continue;
        }
        if (f.x < -16) f.x = width + 16;
        if (f.x > width + 16) f.x = -16;

        if (f.kind === "crystal") {
          drawCrystal(ctx, f.x, f.y, f.radius, f.angle, f.opacity);
        } else {
          ctx.save();
          ctx.beginPath();
          ctx.shadowColor = `rgba(0, 152, 255, ${f.opacity * 0.42})`;
          ctx.shadowBlur = 4;
          ctx.fillStyle = `rgba(232, 246, 255, ${f.opacity})`;
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.lineWidth = 0.6;
          ctx.strokeStyle = `rgba(0, 152, 255, ${f.opacity * 0.28})`;
          ctx.stroke();
          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    const handleVisibility = () => {
      paused = document.hidden;
      if (!paused) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(render);
      } else if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);
    if (!paused) {
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(render);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [shouldRender]);

  if (!shouldRender) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[55] h-full w-full"
    />
  );
};
