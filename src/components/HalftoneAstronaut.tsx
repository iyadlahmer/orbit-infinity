"use client";

import { useEffect, useRef } from "react";

function renderHalftoneAstronaut(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = 520;
  const h = 640;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Offscreen luminance map for stylized retrofuturistic astronaut silhouette
  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const octx = off.getContext("2d");
  if (!octx) return;

  // Transparent background
  octx.clearRect(0, 0, w, h);

  // Outer EVA backpack
  octx.fillStyle = "rgb(42,42,46)";
  octx.fillRect(142, 240, 236, 210);

  // Backpack highlights
  octx.fillStyle = "rgb(140,140,148)";
  octx.fillRect(156, 256, 48, 86);
  octx.fillRect(316, 256, 48, 86);

  // Torso suit body
  const torsoGrad = octx.createLinearGradient(110, 260, 410, 620);
  torsoGrad.addColorStop(0, "rgb(215,215,220)");
  torsoGrad.addColorStop(0.45, "rgb(115,115,122)");
  torsoGrad.addColorStop(1, "rgb(28,28,32)");
  octx.fillStyle = torsoGrad;
  octx.beginPath();
  octx.moveTo(155, 290);
  octx.quadraticCurveTo(260, 262, 365, 290);
  octx.lineTo(445, 595);
  octx.lineTo(75, 595);
  octx.closePath();
  octx.fill();

  // Shoulder ribbed rings
  octx.strokeStyle = "rgb(35,35,40)";
  octx.lineWidth = 10;
  octx.beginPath();
  octx.moveTo(138, 365);
  octx.quadraticCurveTo(175, 345, 196, 315);
  octx.stroke();
  octx.beginPath();
  octx.moveTo(382, 365);
  octx.quadraticCurveTo(345, 345, 324, 315);
  octx.stroke();

  // Chest control module (DCM)
  octx.fillStyle = "rgb(235,235,240)";
  octx.fillRect(212, 368, 96, 86);
  octx.fillStyle = "rgb(24,24,28)";
  octx.fillRect(224, 382, 34, 24);
  octx.fillRect(268, 382, 28, 12);
  octx.fillRect(268, 404, 28, 12);
  octx.fillStyle = "rgb(90,90,96)";
  octx.beginPath();
  octx.arc(236, 430, 8, 0, Math.PI * 2);
  octx.arc(262, 430, 8, 0, Math.PI * 2);
  octx.arc(286, 430, 8, 0, Math.PI * 2);
  octx.fill();

  // Suit diagonal straps
  octx.strokeStyle = "rgb(32,32,36)";
  octx.lineWidth = 14;
  octx.beginPath();
  octx.moveTo(205, 295);
  octx.lineTo(222, 540);
  octx.moveTo(315, 295);
  octx.lineTo(298, 540);
  octx.stroke();

  // Helmet neck ring
  octx.fillStyle = "rgb(60,60,66)";
  octx.beginPath();
  octx.ellipse(260, 292, 92, 24, 0, 0, Math.PI * 2);
  octx.fill();
  octx.fillStyle = "rgb(190,190,196)";
  octx.beginPath();
  octx.ellipse(260, 286, 82, 16, 0, 0, Math.PI * 2);
  octx.fill();

  // Helmet outer shell
  const helmetGrad = octx.createRadialGradient(215, 118, 18, 260, 178, 145);
  helmetGrad.addColorStop(0, "rgb(250,250,252)");
  helmetGrad.addColorStop(0.55, "rgb(165,165,172)");
  helmetGrad.addColorStop(0.88, "rgb(52,52,58)");
  helmetGrad.addColorStop(1, "rgb(18,18,22)");
  octx.fillStyle = helmetGrad;
  octx.beginPath();
  octx.arc(260, 178, 118, 0, Math.PI * 2);
  octx.fill();

  // Helmet visor recess
  octx.fillStyle = "rgb(12,12,16)";
  octx.beginPath();
  octx.ellipse(260, 184, 86, 68, 0, 0, Math.PI * 2);
  octx.fill();

  // Visor reflection bands (iconic Apollo horizon glare)
  const visorGrad = octx.createLinearGradient(180, 120, 340, 245);
  visorGrad.addColorStop(0, "rgb(22,22,28)");
  visorGrad.addColorStop(0.32, "rgb(10,10,14)");
  visorGrad.addColorStop(0.52, "rgb(225,225,232)");
  visorGrad.addColorStop(0.62, "rgb(14,14,18)");
  visorGrad.addColorStop(1, "rgb(38,38,44)");
  octx.fillStyle = visorGrad;
  octx.beginPath();
  octx.ellipse(260, 184, 78, 60, 0, 0, Math.PI * 2);
  octx.fill();

  // Crisp upper specular curve on visor
  octx.strokeStyle = "rgb(255,255,255)";
  octx.lineWidth = 6;
  octx.beginPath();
  octx.arc(260, 192, 62, Math.PI * 1.15, Math.PI * 1.62);
  octx.stroke();

  // Small cobalt horizon dot reflection inside visor
  octx.fillStyle = "rgb(245,245,250)";
  octx.beginPath();
  octx.arc(228, 168, 12, 0, Math.PI * 2);
  octx.fill();

  // Read pixels and render crisp angled halftone grid
  const img = octx.getImageData(0, 0, w, h).data;
  ctx.clearRect(0, 0, w, h);

  const cell = 7;
  const maxR = cell * 0.56;

  // Detect dark mode via computed ink color so dots always contrast cleanly
  const isDark =
    document.documentElement.dataset.theme === "dark" ||
    (!document.documentElement.dataset.theme &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);

  const inkColor = isDark ? "#EAE8DF" : "#111216";
  ctx.fillStyle = inkColor;

  for (let y = 0; y < h; y += cell) {
    const rowOffset = (Math.floor(y / cell) % 2) * (cell * 0.5);
    for (let x = 0; x < w; x += cell) {
      const px = Math.min(w - 1, Math.round(x + rowOffset));
      const py = Math.min(h - 1, y);
      const idx = (py * w + px) * 4;
      const alpha = img[idx + 3];
      if (alpha < 40) continue;

      const lum = (img[idx] * 0.299 + img[idx + 1] * 0.587 + img[idx + 2] * 0.114) / 255;
      // Higher darkness -> larger dot radius (high-contrast monochrome poster halftone)
      const density = isDark ? lum : 1 - lum * 0.88;
      const radius = Math.max(0.75, density * maxR);

      if (radius > 0.85) {
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Crisp Swiss registration crosshairs overlaid on the halftone print
  ctx.strokeStyle = isDark ? "rgba(59,91,255,0.85)" : "rgba(11,36,251,0.85)";
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  // Top-right visor target reticle
  ctx.moveTo(352, 118);
  ctx.lineTo(378, 118);
  ctx.moveTo(365, 105);
  ctx.lineTo(365, 131);
  // Shoulder registration mark
  ctx.moveTo(106, 422);
  ctx.lineTo(132, 422);
  ctx.moveTo(119, 409);
  ctx.lineTo(119, 435);
  ctx.stroke();

  // Horizontal telemetry band under helmet
  ctx.strokeStyle = isDark ? "rgba(244,243,238,0.24)" : "rgba(17,18,22,0.24)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(260, 178, 146, Math.PI * 0.82, Math.PI * 1.18);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(260, 178, 146, -Math.PI * 0.18, Math.PI * 0.18);
  ctx.stroke();
}

export function HalftoneAstronaut() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    renderHalftoneAstronaut(canvas);

    // Re-render when data-theme attribute toggles
    const observer = new MutationObserver(() => {
      renderHalftoneAstronaut(canvas);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const onSchemeChange = () => renderHalftoneAstronaut(canvas);
    mediaQuery.addEventListener("change", onSchemeChange);

    // Subtle GPU-accelerated pointer parallax only on fine pointer + motion allowed
    const canParallax =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const animate = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      if (layerRef.current) {
        layerRef.current.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      }
      if (
        Math.abs(targetX - currentX) > 0.05 ||
        Math.abs(targetY - currentY) > 0.05
      ) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetX = nx * 20;
      targetY = ny * 14;
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    if (canParallax) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
    }

    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener("change", onSchemeChange);
      if (canParallax) {
        window.removeEventListener("pointermove", handlePointerMove);
      }
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-[420px] select-none pointer-events-none lg:max-w-[490px]"
      aria-hidden="true"
    >
      <div
        ref={layerRef}
        className="relative will-change-transform"
        style={{ transform: "translate3d(0, 0, 0)" }}
      >
        <canvas
          ref={canvasRef}
          className="h-auto w-full block"
          style={{ aspectRatio: "520 / 640" }}
        />
        <div className="absolute bottom-4 right-2 border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/90 px-2.5 py-1 font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)] backdrop-blur-xs">
          FIG. 01 — EVA SUIT MK-IV
        </div>
      </div>
    </div>
  );
}
