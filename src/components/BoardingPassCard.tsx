"use client";

import { useEffect, useRef, useState } from "react";
import type { ExpeditionTier } from "@/data/orbit";
import { openBookingModal } from "@/lib/bookingEvents";

interface BoardingPassCardProps {
  tier: ExpeditionTier;
}

function ManifestBarcode({ seed, inverted }: { seed: string; inverted: boolean }) {
  return (
    <div
      className="flex h-9 items-stretch gap-[2px]"
      aria-hidden="true"
    >
      {seed.split("").map((bit, idx) => (
        <span
          key={idx}
          className={bit === "1" ? "w-[2px]" : "w-[1px] opacity-35"}
          style={{
            backgroundColor: inverted ? "#FFFFFF" : "var(--ink-primary)",
          }}
        />
      ))}
    </div>
  );
}

export function BoardingPassCard({ tier }: BoardingPassCardProps) {
  const [tearing, setTearing] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleTear = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      openBookingModal({ tierId: tier.id });
      return;
    }

    setTearing(true);
    timerRef.current = window.setTimeout(() => {
      openBookingModal({ tierId: tier.id });
      setTearing(false);
      timerRef.current = null;
    }, 240);
  };

  const isFeatured = tier.featured;

  return (
    <article
      className={`relative flex flex-col border overflow-hidden md:flex-row ${
        isFeatured
          ? "border-[var(--accent-cobalt)] bg-[var(--accent-cobalt)] text-white"
          : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
      }`}
    >
      {/* Left main pass body */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span
                className={`font-mono-tabular text-[11px] font-medium uppercase tracking-[0.14em] ${
                  isFeatured ? "text-white/85" : "text-[var(--accent-cobalt)]"
                }`}
              >
                {tier.flightCode}
              </span>
              {isFeatured && (
                <span className="border border-white/40 bg-white/15 px-2 py-0.5 font-mono-tabular text-[9px] uppercase tracking-[0.14em] text-white">
                  Featured Manifest
                </span>
              )}
            </div>
            <span
              className={`font-mono-tabular text-[11px] uppercase tracking-[0.1em] ${
                isFeatured ? "text-white/80" : "text-[var(--ink-muted)]"
              }`}
            >
              {tier.duration}
            </span>
          </div>

          <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
            {tier.name}
          </h3>
          <p
            className={`mt-1 font-mono-tabular text-xs uppercase tracking-[0.1em] ${
              isFeatured ? "text-white/85" : "text-[var(--ink-muted)]"
            }`}
          >
            {tier.highlight}
          </p>

          <ul className="mt-6 space-y-2.5 text-sm">
            {tier.manifestNotes.map((note) => (
              <li key={note} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className={`mt-1.5 inline-block h-1.5 w-1.5 shrink-0 ${
                    isFeatured ? "bg-white" : "bg-[var(--accent-cobalt)]"
                  }`}
                />
                <span className={isFeatured ? "text-white/95" : "text-[var(--ink-primary)]"}>
                  {note}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className={`mt-8 flex flex-wrap items-end justify-between gap-4 border-t pt-5 ${
            isFeatured ? "border-white/25" : "border-[var(--border-hairline)]"
          }`}
        >
          <div>
            <p
              className={`font-mono-tabular text-[10px] uppercase tracking-[0.14em] ${
                isFeatured ? "text-white/75" : "text-[var(--ink-muted)]"
              }`}
            >
              Fare Per Passenger
            </p>
            <p className="mt-1 font-display text-3xl font-bold tracking-[-0.03em] font-mono-tabular">
              {tier.price}
            </p>
          </div>
          <ManifestBarcode seed={tier.barcodeSeed} inverted={isFeatured} />
        </div>
      </div>

      {/* Perforated divider + semicircular notches */}
      <div className="relative flex items-center justify-center md:w-px">
        <div
          className={`h-px w-full border-t border-dashed md:h-full md:w-px md:border-t-0 md:border-l ${
            isFeatured ? "border-white/40" : "border-[var(--border-hairline)]"
          }`}
        />
        {/* Horizontal notches (desktop) */}
        <span className="ticket-notch-top hidden -top-[12px] left-1/2 -translate-x-1/2 md:block" aria-hidden="true" />
        <span className="ticket-notch-bottom hidden -bottom-[12px] left-1/2 -translate-x-1/2 md:block" aria-hidden="true" />
        {/* Side notches (mobile) */}
        <span className="ticket-notch-left md:hidden" aria-hidden="true" />
        <span className="ticket-notch-right md:hidden" aria-hidden="true" />
      </div>

      {/* Detachable Stub */}
      <div
        data-tearing={tearing ? "true" : "false"}
        className={`tear-stub flex flex-col justify-between p-6 md:w-[220px] md:shrink-0 ${
          isFeatured ? "bg-[#0719B8] text-white" : "bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
        }`}
      >
        <div className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] opacity-80">
          <p>BOARDING STUB</p>
          <p className="mt-1">{tier.flightCode}</p>
        </div>

        <button
          type="button"
          onClick={handleTear}
          className={`mt-6 inline-flex min-h-[48px] w-full items-center justify-center px-4 font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors active:translate-y-px cursor-pointer ${
            isFeatured
              ? "bg-white text-[#0B24FB] hover:bg-white/90"
              : "bg-[var(--accent-cobalt)] text-white hover:bg-[var(--accent-cobalt-hover)]"
          }`}
        >
          TEAR TO RESERVE ↗
        </button>

        <p className="mt-4 font-mono-tabular text-[9px] uppercase tracking-[0.12em] opacity-70">
          REFUNDABLE MANIFEST HOLD
        </p>
      </div>
    </article>
  );
}
