"use client";

import { useEffect, useState } from "react";

export function ScrollProgressRail() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frameId = 0;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(pct);
      frameId = 0;
    };

    const onScroll = () => {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <aside
      aria-label="Scroll progress"
      className="pointer-events-none fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex xl:right-5"
    >
      <span className="writing-vertical font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
        Scroll to explore
      </span>
      <div className="relative h-28 w-[2px] bg-[var(--border-hairline)] overflow-hidden">
        <div
          className="absolute inset-x-0 top-0 h-full origin-top bg-[var(--accent-cobalt)]"
          style={{ transform: `scaleY(${progress})` }}
        />
      </div>
      <span className="font-mono-tabular text-[10px] text-[var(--ink-muted)]">
        {String(Math.round(progress * 100)).padStart(2, "0")}%
      </span>
    </aside>
  );
}
