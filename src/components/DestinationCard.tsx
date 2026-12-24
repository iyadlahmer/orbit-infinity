"use client";

import { useState } from "react";
import type { DestinationItem } from "@/data/orbit";
import { openBookingModal } from "@/lib/bookingEvents";

interface DestinationCardProps {
  destination: DestinationItem;
}

function DestinationArtwork({ type }: { type: DestinationItem["artworkType"] }) {
  if (type === "leo") {
    return (
      <svg viewBox="0 0 400 280" className="zoom-frame-img h-full w-full block" aria-hidden="true">
        <rect width="400" height="280" fill="#0A0C12" />
        {/* Grid ticks */}
        <path d="M0 70h400M0 140h400M0 210h400M100 0v280M200 0v280M300 0v280" stroke="rgba(244,243,238,0.08)" strokeWidth="1" />
        {/* Curved cobalt atmospheric limb */}
        <circle cx="200" cy="430" r="245" fill="#0B24FB" opacity="0.22" />
        <circle cx="200" cy="430" r="230" fill="#0B24FB" />
        <circle cx="200" cy="430" r="218" fill="#0E121C" />
        {/* Horizon glow rim */}
        <circle cx="200" cy="430" r="228" fill="none" stroke="#DCE3FF" strokeWidth="2.5" opacity="0.85" />
        {/* Orbital Station Truss Silhouette */}
        <g transform="translate(200 112)">
          <line x1="-110" y1="0" x2="110" y2="0" stroke="#F4F3EE" strokeWidth="3" />
          {/* Solar arrays */}
          <rect x="-102" y="-36" width="22" height="72" fill="#18224A" stroke="#F4F3EE" strokeWidth="1" />
          <rect x="-72" y="-36" width="22" height="72" fill="#18224A" stroke="#F4F3EE" strokeWidth="1" />
          <rect x="50" y="-36" width="22" height="72" fill="#18224A" stroke="#F4F3EE" strokeWidth="1" />
          <rect x="80" y="-36" width="22" height="72" fill="#18224A" stroke="#F4F3EE" strokeWidth="1" />
          {/* Habitation core */}
          <rect x="-24" y="-14" width="48" height="28" fill="#F4F3EE" />
          <circle cx="0" cy="0" r="6" fill="#0B24FB" />
          <rect x="-6" y="14" width="12" height="22" fill="#B8BAC2" />
        </g>
        <text x="20" y="28" fill="rgba(244,243,238,0.65)" fontFamily="monospace" fontSize="10">ALT 420.0 KM · INCL 51.6°</text>
      </svg>
    );
  }

  if (type === "lunar") {
    return (
      <svg viewBox="0 0 400 280" className="zoom-frame-img h-full w-full block" aria-hidden="true">
        <rect width="400" height="280" fill="#0A0C12" />
        <path d="M0 140h400M200 0v280" stroke="rgba(244,243,238,0.1)" strokeWidth="1" />
        {/* Free-return figure-eight trajectory */}
        <ellipse cx="200" cy="142" rx="142" ry="74" fill="none" stroke="#3B5BFF" strokeWidth="1.5" strokeDasharray="5 5" />
        <ellipse cx="200" cy="142" rx="108" ry="108" fill="none" stroke="rgba(244,243,238,0.16)" strokeWidth="1" />
        {/* Moon globe with high-contrast terminator */}
        <circle cx="200" cy="142" r="64" fill="#E8E6DF" />
        <path d="M200 78a64 64 0 0 1 0 128 38 64 0 0 1 0-128z" fill="#181A22" />
        {/* Crater detail */}
        <circle cx="176" cy="126" r="10" fill="none" stroke="rgba(17,18,22,0.35)" strokeWidth="1.5" />
        <circle cx="164" cy="158" r="6" fill="none" stroke="rgba(17,18,22,0.35)" strokeWidth="1.2" />
        <circle cx="188" cy="172" r="14" fill="none" stroke="rgba(17,18,22,0.28)" strokeWidth="1.2" />
        {/* Small Gateway beacon */}
        <circle cx="308" cy="94" r="5" fill="#3B5BFF" />
        <circle cx="308" cy="94" r="11" fill="none" stroke="#F4F3EE" strokeWidth="1" />
        <text x="20" y="28" fill="rgba(244,243,238,0.65)" fontFamily="monospace" fontSize="10">DIST 384,400 KM · NRHO</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 280" className="zoom-frame-img h-full w-full block" aria-hidden="true">
      <rect width="400" height="280" fill="#090B10" />
      {/* Tiny cobalt Earth in sky */}
      <circle cx="288" cy="68" r="16" fill="#0B24FB" />
      <path d="M288 52a16 16 0 0 1 0 32 9 16 0 0 1 0-32z" fill="#090B10" />
      {/* Stars */}
      <circle cx="64" cy="48" r="1.2" fill="#F4F3EE" />
      <circle cx="122" cy="88" r="1" fill="#F4F3EE" opacity="0.7" />
      <circle cx="210" cy="42" r="1.3" fill="#F4F3EE" />
      <circle cx="348" cy="92" r="1.1" fill="#F4F3EE" opacity="0.8" />
      {/* Layered lunar mountain ridges */}
      <path d="M0 194 L72 158 L138 182 L218 144 L292 178 L352 162 L400 184 V280 H0 Z" fill="#1C1F2A" />
      <path d="M0 218 L96 196 L188 214 L274 190 L400 220 V280 H0 Z" fill="#2E3240" />
      <path d="M0 238 Q120 224 220 242 T400 234 V280 H0 Z" fill="#D9D7CE" />
      {/* Surface habitat domes */}
      <g transform="translate(154 212)">
        <path d="M-26 16 A26 26 0 0 1 26 16 Z" fill="#F4F3EE" />
        <rect x="-26" y="16" width="52" height="8" fill="#111216" />
        <rect x="-12" y="2" width="24" height="6" fill="#0B24FB" />
        <line x1="26" y1="14" x2="54" y2="14" stroke="#F4F3EE" strokeWidth="4" />
        <path d="M54 16 A16 16 0 0 1 86 16 Z" fill="#C9C7BE" />
      </g>
      <text x="20" y="28" fill="rgba(244,243,238,0.65)" fontFamily="monospace" fontSize="10">0.67°N 23.47°E · 0.16G EVA</text>
    </svg>
  );
}

export function DestinationCard({ destination }: DestinationCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="destination-card-shell group border border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-colors hover:border-[var(--ink-primary)]">
      <div className="destination-card-inner">
        {/* Catalog Header */}
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-5 py-3">
          <span className="font-mono-tabular text-[11px] font-medium tracking-[0.12em] text-[var(--accent-cobalt)]">
            {destination.catalogNo}
          </span>
          <span className="font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
            {destination.launchSite.split("·")[0].trim()}
          </span>
        </div>

        {/* Overflow-clipped visual frame with GPU hover zoom */}
        <div className="relative overflow-hidden border-b border-[var(--border-hairline)] bg-[#0A0C12]" style={{ aspectRatio: "400 / 280" }}>
          <DestinationArtwork type={destination.artworkType} />
          <div className="pointer-events-none absolute bottom-3 left-3 border border-white/20 bg-black/65 px-2.5 py-1 font-mono-tabular text-[10px] uppercase tracking-[0.1em] text-white backdrop-blur-xs">
            {destination.highlight}
          </div>
        </div>

        {/* Title & Copy */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            {destination.subtitle}
          </p>
          <h3 className="destination-title mt-1.5 font-display text-2xl font-semibold leading-tight tracking-[-0.03em] text-[var(--ink-primary)]">
            {destination.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
            {destination.summary}
          </p>

          {/* Tabular Telemetry Matrix */}
          <div className="destination-meta-grid mt-6 border border-[var(--border-hairline)]">
            <div className="destination-meta-cell border-r border-[var(--border-hairline)] p-3">
              <p className="font-mono-tabular text-[9px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                Altitude
              </p>
              <p className="mt-1 font-mono-tabular text-xs font-medium text-[var(--ink-primary)]">
                {destination.altitude}
              </p>
            </div>
            <div className="destination-meta-cell border-r border-[var(--border-hairline)] p-3">
              <p className="font-mono-tabular text-[9px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                Duration
              </p>
              <p className="mt-1 font-mono-tabular text-xs font-medium text-[var(--ink-primary)]">
                {destination.duration}
              </p>
            </div>
            <div className="destination-meta-cell p-3">
              <p className="font-mono-tabular text-[9px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                Gravity
              </p>
              <p className="mt-1 font-mono-tabular text-xs font-medium text-[var(--ink-primary)]">
                {destination.gravity.split(" ")[0]}
              </p>
            </div>
          </div>

          {/* Expandable telemetry drawer (helpful for touch & deep inspection) */}
          {expanded && (
            <div className="mt-4 space-y-2 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 font-mono-tabular text-[11px]">
              <div className="flex justify-between gap-2">
                <span className="text-[var(--ink-muted)]">INCLINATION</span>
                <span className="text-[var(--ink-primary)]">{destination.orbitInclination}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[var(--ink-muted)]">MANIFEST</span>
                <span className="text-[var(--ink-primary)]">{destination.crewCapacity}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[var(--ink-muted)]">DEPARTURE</span>
                <span className="text-[var(--ink-primary)]">{destination.launchSite}</span>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="mt-5 flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center border border-[var(--border-hairline)] px-3 font-mono-tabular text-[11px] uppercase tracking-[0.1em] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)] cursor-pointer"
            >
              {expanded ? "Hide Specs −" : "Telemetry +"}
            </button>
            <button
              type="button"
              onClick={() =>
                openBookingModal({
                  tierId: destination.recommendedTierId,
                  destinationId: destination.id,
                })
              }
              className="inline-flex min-h-[44px] flex-1 items-center justify-center bg-[var(--accent-cobalt)] px-3 font-mono-tabular text-[11px] font-medium uppercase tracking-[0.1em] text-white transition-colors hover:bg-[var(--accent-cobalt-hover)] cursor-pointer"
            >
              Reserve ↗
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
