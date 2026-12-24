"use client";

import { useEffect, useState } from "react";

interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

const TARGET_OFFSET_MS =
  (42 * 24 * 60 * 60 + 14 * 60 * 60 + 38 * 60 + 27) * 1000;

function computeRemaining(targetMs: number): CountdownParts {
  const diff = Math.max(0, targetMs - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
}

export function LaunchCountdown() {
  const [parts, setParts] = useState<CountdownParts | null>(null);

  useEffect(() => {
    const storageKey = "orbit-07-launch-target";
    let targetMs = 0;

    try {
      const saved = sessionStorage.getItem(storageKey);
      const parsed = saved ? Number(saved) : NaN;
      if (Number.isFinite(parsed) && parsed > Date.now() + 3600_000) {
        targetMs = parsed;
      } else {
        targetMs = Date.now() + TARGET_OFFSET_MS;
        sessionStorage.setItem(storageKey, String(targetMs));
      }
    } catch {
      targetMs = Date.now() + TARGET_OFFSET_MS;
    }

    const sync = () => {
      setParts(computeRemaining(targetMs));
    };

    sync();
    const intervalId = window.setInterval(sync, 1000);

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        sync();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const display = parts ?? {
    days: "--",
    hours: "--",
    minutes: "--",
    seconds: "--",
  };

  return (
    <div
      className="flex flex-col gap-5 bg-[var(--accent-cobalt)] p-5 text-white sm:p-6"
      role="region"
      aria-label="Next launch countdown for Orbital 07"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-white/80">
            Next Launch
          </p>
          <p className="mt-1 font-display text-2xl font-semibold tracking-[-0.03em] text-white">
            ORBITAL 07
          </p>
        </div>
        {/* Monochrome crescent/orbital moon mark */}
        <svg
          width="36"
          height="36"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <circle cx="20" cy="20" r="14" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
          <path
            d="M24 8a12 12 0 1 0 7.8 21.1A10.5 10.5 0 0 1 24 8z"
            fill="#FFFFFF"
          />
          <circle cx="27" cy="14" r="1.2" fill="rgba(255,255,255,0.85)" />
        </svg>
      </div>

      <div
        className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-baseline gap-1 border-t border-white/25 pt-4 font-mono-tabular"
        aria-live="off"
      >
        <div className="flex flex-col">
          <span className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
            {display.days}
          </span>
          <span className="text-[9px] uppercase tracking-[0.14em] text-white/75">
            DD
          </span>
        </div>
        <span className="text-lg text-white/60">:</span>
        <div className="flex flex-col">
          <span className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
            {display.hours}
          </span>
          <span className="text-[9px] uppercase tracking-[0.14em] text-white/75">
            HH
          </span>
        </div>
        <span className="text-lg text-white/60">:</span>
        <div className="flex flex-col">
          <span className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
            {display.minutes}
          </span>
          <span className="text-[9px] uppercase tracking-[0.14em] text-white/75">
            MM
          </span>
        </div>
        <span className="text-lg text-white/60">:</span>
        <div className="flex flex-col">
          <span className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
            {display.seconds}
          </span>
          <span className="text-[9px] uppercase tracking-[0.14em] text-white/75">
            SS
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-white/80">
        <span>PAD 39-C</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
          T-MINUS NOMINAL
        </span>
      </div>
    </div>
  );
}
