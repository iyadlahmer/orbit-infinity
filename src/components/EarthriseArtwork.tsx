"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  speed: number;
  alpha: number;
}

export function EarthriseArtwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 440;
    const h = 620;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Deterministic pseudo-random stars
    const stars: Star[] = [];
    let seed = 19681224;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    for (let i = 0; i < 64; i += 1) {
      stars.push({
        x: rand() * w,
        y: rand() * (h * 0.72),
        r: rand() > 0.8 ? 1.5 : 0.85,
        speed: 0.06 + rand() * 0.14,
        alpha: 0.25 + rand() * 0.65,
      });
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let rafId = 0;
    let tick = 0;

    const draw = () => {
      // Deep space archival backdrop
      ctx.fillStyle = "#080A10";
      ctx.fillRect(0, 0, w, h);

      // Subtle cobalt atmospheric wash behind Earth
      const glow = ctx.createRadialGradient(220, 250, 30, 220, 250, 210);
      glow.addColorStop(0, "rgba(11, 36, 251, 0.42)");
      glow.addColorStop(0.55, "rgba(11, 36, 251, 0.12)");
      glow.addColorStop(1, "rgba(8, 10, 16, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Drifting stars
      for (const s of stars) {
        const sx = (s.x + tick * s.speed) % w;
        const pulse = reducedMotion
          ? s.alpha
          : s.alpha * (0.78 + 0.22 * Math.sin(tick * 0.02 + s.x));
        ctx.fillStyle = `rgba(244, 243, 238, ${pulse.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Earth disc (cobalt + halftone terminator)
      const ex = 220;
      const ey = 250;
      const er = 104;

      ctx.save();
      ctx.beginPath();
      ctx.arc(ex, ey, er, 0, Math.PI * 2);
      ctx.clip();

      // Base illuminated cobalt ocean
      const earthGrad = ctx.createRadialGradient(
        ex - 36,
        ey - 44,
        12,
        ex + 10,
        ey + 18,
        er * 1.25,
      );
      earthGrad.addColorStop(0, "#7E94FF");
      earthGrad.addColorStop(0.32, "#1933FF");
      earthGrad.addColorStop(0.68, "#0B24FB");
      earthGrad.addColorStop(1, "#05070E");
      ctx.fillStyle = earthGrad;
      ctx.fillRect(ex - er, ey - er, er * 2, er * 2);

      // Stylized cloud bands
      ctx.fillStyle = "rgba(246, 245, 240, 0.88)";
      ctx.beginPath();
      ctx.ellipse(ex - 26, ey - 28, 56, 11, -0.25, 0, Math.PI * 2);
      ctx.ellipse(ex + 22, ey - 4, 48, 8, -0.18, 0, Math.PI * 2);
      ctx.ellipse(ex - 10, ey - 58, 36, 6, -0.1, 0, Math.PI * 2);
      ctx.ellipse(ex - 42, ey + 18, 30, 6, -0.3, 0, Math.PI * 2);
      ctx.fill();

      // Crisp halftone shadow terminator over lower-right hemisphere
      ctx.fillStyle = "#080A10";
      const step = 6;
      for (let y = ey - er; y <= ey + er; y += step) {
        for (let x = ex - er; x <= ex + er; x += step) {
          const dx = (x - (ex - 24)) / er;
          const dy = (y - (ey - 30)) / er;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > 0.72) {
            const dotR = Math.min(step * 0.62, (dist - 0.68) * 5.2);
            if (dotR > 0.6) {
              ctx.beginPath();
              ctx.arc(x, y, dotR, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      ctx.restore();

      // Thin orbital rim ring
      ctx.strokeStyle = "rgba(244, 243, 238, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(ex, ey, er + 18, 0, Math.PI * 2);
      ctx.stroke();

      // Foreground lunar horizon (monochrome halftone regolith)
      ctx.fillStyle = "#161820";
      ctx.beginPath();
      ctx.moveTo(0, 486);
      ctx.quadraticCurveTo(118, 456, 226, 474);
      ctx.quadraticCurveTo(340, 492, 440, 466);
      ctx.lineTo(440, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();

      // Halftone texture across lunar surface
      ctx.fillStyle = "rgba(244, 243, 238, 0.22)";
      for (let y = 472; y < h; y += 7) {
        const rowShift = ((y / 7) % 2) * 3.5;
        for (let x = 0; x < w; x += 7) {
          const horizonY =
            476 + Math.sin((x / w) * Math.PI * 2.2) * 14 - (y - 472) * 0.02;
          if (y < horizonY) continue;
          const craterDist = Math.hypot(x - 128, y - 548);
          const crater2Dist = Math.hypot(x - 322, y - 524);
          let r = Math.max(0.6, 2.2 - (y - 472) * 0.011);
          if (craterDist < 42) r = craterDist > 31 ? 2.4 : 0.4;
          if (crater2Dist < 28) r = crater2Dist > 21 ? 2.1 : 0.35;
          ctx.beginPath();
          ctx.arc(x + rowShift, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Crisp Swiss horizon coordinate line
      ctx.strokeStyle = "rgba(244, 243, 238, 0.28)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(24, 34);
      ctx.lineTo(w - 24, 34);
      ctx.moveTo(24, h - 34);
      ctx.lineTo(w - 24, h - 34);
      ctx.stroke();

      // Small plate annotations
      ctx.fillStyle = "rgba(244, 243, 238, 0.72)";
      ctx.font = "500 10px monospace";
      ctx.fillText("PLATE 04 — EARTHRISE", 24, 25);
      ctx.fillText("384,400 KM", w - 92, 25);
      ctx.fillText("AS08-14-2383 / ARCHIVAL RECONSTRUCTION", 24, h - 18);

      if (!reducedMotion) {
        tick += 0.45;
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div className="relative w-full overflow-hidden border border-[var(--border-hairline)] bg-[#080A10]">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Halftone cobalt and monochrome Earthrise poster artwork above the lunar horizon"
        className="block h-full w-full object-cover"
        style={{ aspectRatio: "440 / 620" }}
      />
    </div>
  );
}
