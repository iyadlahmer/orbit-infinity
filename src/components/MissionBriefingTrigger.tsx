"use client";

import { useEffect, useRef, useState } from "react";

export function MissionBriefingTrigger() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setIsOpen(false);
      triggerRef.current?.focus();
    };

    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  // CRT Orbital Telemetry Radar Animation when modal is open
  useEffect(() => {
    if (!isOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 600;
    const h = 340;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let rafId = 0;
    let angle = 0;

    const drawRadar = () => {
      ctx.fillStyle = "#060A12";
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.42;
      const cy = h * 0.5;
      const maxR = 126;

      // Subtle CRT grid
      ctx.strokeStyle = "rgba(59, 91, 255, 0.14)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 28) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 28) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Concentric orbital shells
      for (const frac of [0.28, 0.52, 0.76, 1]) {
        ctx.strokeStyle =
          frac === 1 ? "rgba(244, 243, 238, 0.42)" : "rgba(59, 91, 255, 0.38)";
        ctx.lineWidth = frac === 1 ? 1.2 : 1;
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * frac, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Crosshairs
      ctx.strokeStyle = "rgba(244, 243, 238, 0.2)";
      ctx.beginPath();
      ctx.moveTo(cx - maxR - 14, cy);
      ctx.lineTo(cx + maxR + 14, cy);
      ctx.moveTo(cx, cy - maxR - 14);
      ctx.lineTo(cx, cy + maxR + 14);
      ctx.stroke();

      // Rotating radar sweep cone
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      const sweepGrad = ctx.createLinearGradient(0, 0, maxR, -38);
      sweepGrad.addColorStop(0, "rgba(59, 91, 255, 0.52)");
      sweepGrad.addColorStop(1, "rgba(59, 91, 255, 0)");
      ctx.fillStyle = sweepGrad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, maxR, -0.52, 0);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#5874FF";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(maxR, 0);
      ctx.stroke();
      ctx.restore();

      // Elliptical transfer orbit
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.32);
      ctx.strokeStyle = "rgba(244, 243, 238, 0.55)";
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.ellipse(18, 0, maxR * 0.92, maxR * 0.42, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Moving spacecraft blip
      const craftAngle = angle * 0.72 + 1.1;
      const bx = 18 + Math.cos(craftAngle) * maxR * 0.92;
      const by = Math.sin(craftAngle) * maxR * 0.42;
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(bx, by, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#5874FF";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(bx, by, 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Central Earth marker
      ctx.fillStyle = "#0B24FB";
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#F4F3EE";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.stroke();

      // Right-hand telemetry readout column
      const rx = 414;
      ctx.fillStyle = "#F4F3EE";
      ctx.font = "600 11px monospace";
      ctx.fillText("ORBITAL-07 TELEMETRY", rx, 56);

      ctx.strokeStyle = "rgba(244, 243, 238, 0.25)";
      ctx.beginPath();
      ctx.moveTo(rx, 68);
      ctx.lineTo(w - 28, 68);
      ctx.stroke();

      const rows = [
        ["APOGEE", "420.4 KM"],
        ["PERIGEE", "416.8 KM"],
        ["VELOCITY", "7.66 KM/S"],
        ["INCLINATION", "51.64 DEG"],
        ["AZIMUTH", `${String(Math.round(((angle * 180) / Math.PI) % 360)).padStart(3, "0")}°`],
        ["CABIN PRESS", "101.3 KPA"],
        ["COMMS LINK", "LOCKED / S-BAND"],
      ];

      rows.forEach(([label, val], idx) => {
        const y = 98 + idx * 28;
        ctx.fillStyle = "rgba(154, 160, 174, 0.9)";
        ctx.font = "500 10px monospace";
        ctx.fillText(label, rx, y);
        ctx.fillStyle = idx === 6 ? "#5874FF" : "#F4F3EE";
        ctx.font = "600 11px monospace";
        ctx.fillText(val, rx, y + 13);
      });

      // Scanline texture
      ctx.fillStyle = "rgba(0, 0, 0, 0.18)";
      for (let y = 0; y < h; y += 3) {
        ctx.fillRect(0, y, w, 1);
      }

      if (!reducedMotion) {
        angle += 0.018;
        rafId = window.requestAnimationFrame(drawRadar);
      }
    };

    drawRadar();

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [isOpen]);

  const openModal = () => {
    setIsOpen(true);
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      closeModal();
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openModal}
        aria-haspopup="dialog"
        className="group relative flex w-full flex-col justify-between overflow-hidden border border-[var(--border-hairline)] bg-[#0E1017] p-5 text-left text-[#F4F3EE] transition-colors hover:border-[var(--accent-cobalt)] cursor-pointer min-h-[168px]"
      >
        {/* Subtle concentric reticle watermark */}
        <svg
          width="180"
          height="180"
          viewBox="0 0 180 180"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -bottom-10 opacity-30 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-105"
        >
          <circle cx="90" cy="90" r="80" stroke="#F4F3EE" strokeWidth="1" />
          <circle cx="90" cy="90" r="54" stroke="#3B5BFF" strokeWidth="1" />
          <circle cx="90" cy="90" r="28" stroke="#F4F3EE" strokeWidth="1" strokeDasharray="3 4" />
          <path d="M90 6v168M6 90h168" stroke="rgba(244,243,238,0.45)" strokeWidth="1" />
        </svg>

        <div className="relative z-10 flex items-center justify-between">
          <span className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[#9AA0AE]">
            CRT FEED · 02:14
          </span>
          <span className="inline-flex h-2 w-2 rounded-full bg-[#3B5BFF]" aria-hidden="true" />
        </div>

        <div className="relative z-10 mt-8 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-white">
              WATCH MISSION BRIEFING
            </p>
            <p className="mt-1 text-xs text-[#9AA0AE]">
              Live orbital radar & flight telemetry simulation
            </p>
          </div>
          <span className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center border border-white/25 bg-white/5 transition-colors group-hover:border-[#3B5BFF] group-hover:bg-[#3B5BFF]">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M4 2.5l9 5.5-9 5.5V2.5z" />
            </svg>
          </span>
        </div>
      </button>

      <dialog
        ref={dialogRef}
        onClick={handleBackdropClick}
        aria-label="Mission briefing telemetry radar"
        className="orbit-dialog"
      >
        <div className="flex flex-col bg-[#090B10] text-[#F4F3EE]">
          <div className="flex items-center justify-between border-b border-white/15 px-5 py-4 sm:px-6">
            <div>
              <p className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[#9AA0AE]">
                LIVE TELEMETRY SIMULATION
              </p>
              <h3 className="mt-0.5 font-display text-lg font-semibold tracking-[-0.02em]">
                ORBITAL-07 MISSION BRIEFING
              </h3>
            </div>
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close mission briefing"
              className="inline-flex h-[44px] w-[44px] items-center justify-center border border-white/20 text-[#F4F3EE] hover:border-white cursor-pointer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div className="p-4 sm:p-6">
            <div className="overflow-hidden border border-white/15 bg-[#060A12]">
              <canvas
                ref={canvasRef}
                role="img"
                aria-label="Animated CRT radar displaying Orbital-07 trajectory and live telemetry values"
                className="block h-auto w-full"
                style={{ aspectRatio: "600 / 340" }}
              />
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-white/15 pt-4 sm:grid-cols-3">
              <div>
                <p className="font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-[#9AA0AE]">
                  Ascent Duration
                </p>
                <p className="mt-1 font-mono-tabular text-sm text-white">08m 42s to MECO</p>
              </div>
              <div>
                <p className="font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-[#9AA0AE]">
                  Orbital Period
                </p>
                <p className="mt-1 font-mono-tabular text-sm text-white">92m 54s / rev</p>
              </div>
              <div>
                <p className="font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-[#9AA0AE]">
                  Deorbit Window
                </p>
                <p className="mt-1 font-mono-tabular text-sm text-white">Rev 46 · Atlantic</p>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
