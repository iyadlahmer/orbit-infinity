"use client";

import { useState, useSyncExternalStore } from "react";
import { SPACECRAFT_LAYERS, type SpacecraftLayer } from "@/data/orbit";

function subscribeReducedMotion(callback: () => void): () => void {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

function LayerSvgGeometry({
  layerId,
  active,
}: {
  layerId: SpacecraftLayer["id"];
  active: boolean;
}) {
  const stroke = active ? "var(--accent-cobalt)" : "var(--ink-primary)";
  const accentFill = active ? "var(--accent-cobalt)" : "var(--ink-muted)";

  if (layerId === "capsule") {
    return (
      <g>
        <path
          d="M120 88 C120 42 162 20 200 20 C238 20 280 42 280 88 L292 126 H108 Z"
          fill="var(--bg-surface)"
          stroke={stroke}
          strokeWidth={active ? 2.6 : 1.6}
        />
        {/* Quartz cupola window */}
        <path
          d="M156 76 C156 54 176 42 200 42 C224 42 244 54 244 76 Z"
          fill={active ? "var(--accent-cobalt)" : "var(--bg-canvas)"}
          fillOpacity={active ? 0.16 : 1}
          stroke={stroke}
          strokeWidth="1.4"
        />
        <line x1="200" y1="42" x2="200" y2="76" stroke={stroke} strokeWidth="1" />
        <line x1="178" y1="47" x2="178" y2="76" stroke={stroke} strokeWidth="1" opacity="0.55" />
        <line x1="222" y1="47" x2="222" y2="76" stroke={stroke} strokeWidth="1" opacity="0.55" />
        {/* Panel seams */}
        <line x1="126" y1="98" x2="274" y2="98" stroke={stroke} strokeWidth="1" strokeDasharray="3 4" opacity="0.65" />
        <circle cx="200" cy="112" r="4" fill={accentFill} />
      </g>
    );
  }

  if (layerId === "docking") {
    return (
      <g>
        <ellipse
          cx="200"
          cy="176"
          rx="92"
          ry="24"
          fill="var(--bg-surface)"
          stroke={stroke}
          strokeWidth={active ? 2.6 : 1.6}
        />
        <ellipse
          cx="200"
          cy="176"
          rx="62"
          ry="14"
          fill={active ? "var(--accent-cobalt)" : "var(--bg-canvas)"}
          fillOpacity={active ? 0.14 : 1}
          stroke={stroke}
          strokeWidth="1.2"
        />
        <ellipse
          cx="200"
          cy="176"
          rx="28"
          ry="6"
          fill="none"
          stroke={accentFill}
          strokeWidth="1.5"
        />
        {/* Latch bolts */}
        <circle cx="128" cy="176" r="3" fill={stroke} />
        <circle cx="272" cy="176" r="3" fill={stroke} />
        <circle cx="164" cy="193" r="3" fill={stroke} />
        <circle cx="236" cy="193" r="3" fill={stroke} />
      </g>
    );
  }

  if (layerId === "shield") {
    return (
      <g>
        <path
          d="M92 222 L308 222 L288 258 C242 276 158 276 112 258 Z"
          fill="var(--bg-surface)"
          stroke={stroke}
          strokeWidth={active ? 2.6 : 1.6}
        />
        {/* Hex tile grid bands */}
        <path d="M108 236 H292" stroke={stroke} strokeWidth="1" opacity="0.6" />
        <path d="M118 250 H282" stroke={stroke} strokeWidth="1" opacity="0.6" />
        <path d="M140 222 V264 M170 222 V269 M200 222 V271 M230 222 V269 M260 222 V264" stroke={stroke} strokeWidth="1" opacity="0.45" />
        {/* Thermal highlight bar */}
        <rect x="164" y="229" width="72" height="4" fill={accentFill} opacity="0.7" />
      </g>
    );
  }

  return (
    <g>
      {/* Propulsion service core */}
      <rect
        x="132"
        y="296"
        width="136"
        height="48"
        fill="var(--bg-surface)"
        stroke={stroke}
        strokeWidth={active ? 2.6 : 1.6}
      />
      {/* Fuel feed ribs */}
      <line x1="158" y1="296" x2="158" y2="344" stroke={stroke} strokeWidth="1" opacity="0.6" />
      <line x1="200" y1="296" x2="200" y2="344" stroke={stroke} strokeWidth="1" opacity="0.6" />
      <line x1="242" y1="296" x2="242" y2="344" stroke={stroke} strokeWidth="1" opacity="0.6" />
      {/* Three methalox engine bells */}
      <path
        d="M146 344 L138 378 H168 L160 344 Z"
        fill="var(--bg-canvas)"
        stroke={stroke}
        strokeWidth={active ? 2.2 : 1.4}
      />
      <path
        d="M188 344 L178 386 H222 L212 344 Z"
        fill={active ? "var(--accent-cobalt)" : "var(--bg-canvas)"}
        fillOpacity={active ? 0.16 : 1}
        stroke={stroke}
        strokeWidth={active ? 2.4 : 1.6}
      />
      <path
        d="M240 344 L232 378 H262 L254 344 Z"
        fill="var(--bg-canvas)"
        stroke={stroke}
        strokeWidth={active ? 2.2 : 1.4}
      />
    </g>
  );
}

export function SpacecraftSchematic() {
  const [explodePct, setExplodePct] = useState(65);
  const [selectedId, setSelectedId] = useState<string>(SPACECRAFT_LAYERS[0].id);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const selectedLayer =
    SPACECRAFT_LAYERS.find((layer) => layer.id === selectedId) ??
    SPACECRAFT_LAYERS[0];

  const effectivePct = reducedMotion ? 100 : explodePct;
  const spreadPx = (effectivePct / 100) * 46;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Interactive SVG Exploded Schematic */}
      <div className="flex flex-col border border-[var(--border-hairline)] bg-[var(--bg-surface)] lg:col-span-7">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-5 py-3.5">
          <div className="flex items-center gap-3">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--ink-primary)]">
              ORBITAL-07
            </span>
            <span className="font-mono-tabular text-[11px] text-[var(--accent-cobalt)]">
              {String(Math.round(effectivePct)).padStart(3, "0")}% EXP
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setExplodePct(0)}
              disabled={reducedMotion}
              className={`min-h-[44px] border px-3.5 font-mono-tabular text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
                effectivePct === 0
                  ? "border-[var(--accent-cobalt)] bg-[var(--accent-cobalt)] text-white"
                  : "border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)]"
              }`}
            >
              Assembled
            </button>
            <button
              type="button"
              onClick={() => setExplodePct(100)}
              className={`min-h-[44px] border px-3.5 font-mono-tabular text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                effectivePct === 100
                  ? "border-[var(--accent-cobalt)] bg-[var(--accent-cobalt)] text-white"
                  : "border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)]"
              }`}
            >
              Exploded
            </button>
          </div>
        </div>

        {/* SVG Stage */}
        <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[var(--bg-canvas)]/60 p-4 sm:p-8">
          {/* Technical center datum axis */}
          <div
            className="pointer-events-none absolute inset-y-6 left-1/2 w-px -translate-x-1/2 border-l border-dashed border-[var(--border-hairline)]"
            aria-hidden="true"
          />

          <svg
            viewBox="0 0 400 440"
            className="relative z-10 h-auto w-full max-w-[440px] overflow-visible"
            role="group"
            aria-label="Orbital-07 four-layer exploded technical diagram"
          >
            {SPACECRAFT_LAYERS.map((layer) => {
              const isActive = layer.id === selectedLayer.id;
              const translateY = layer.explodeOffset * spreadPx;

              return (
                <g
                  key={layer.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${layer.index} ${layer.name}`}
                  aria-pressed={isActive}
                  onClick={() => setSelectedId(layer.id)}
                  onFocus={() => setSelectedId(layer.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedId(layer.id);
                    }
                  }}
                  style={{
                    transform: `translateY(${translateY}px)`,
                    transition: reducedMotion
                      ? "none"
                      : "transform 0.32s cubic-bezier(0.22, 1, 0.36, 1)",
                    cursor: "pointer",
                  }}
                >
                  <LayerSvgGeometry layerId={layer.id} active={isActive} />
                  {/* Callout index marker */}
                  <g
                    transform={`translate(324 ${
                      layer.id === "capsule"
                        ? 86
                        : layer.id === "docking"
                          ? 176
                          : layer.id === "shield"
                            ? 244
                            : 326
                    })`}
                  >
                    <line
                      x1="-28"
                      y1="0"
                      x2="0"
                      y2="0"
                      stroke={isActive ? "var(--accent-cobalt)" : "var(--border-hairline)"}
                      strokeWidth={isActive ? 1.8 : 1}
                    />
                    <text
                      x="6"
                      y="4"
                      fill={isActive ? "var(--accent-cobalt)" : "var(--ink-muted)"}
                      fontFamily="monospace"
                      fontSize="11"
                      fontWeight={isActive ? "700" : "500"}
                    >
                      {layer.index}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Accessible Range Scrubber */}
        <div className="border-t border-[var(--border-hairline)] px-5 py-3">
          <div className="flex items-center justify-between gap-4">
            <label
              htmlFor="schematic-scrubber"
              className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
            >
              Separation Scrubber
            </label>
            <span className="font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-[var(--ink-primary)]">
              {reducedMotion ? "STATIC EXPANDED VIEW" : `${explodePct}%`}
            </span>
          </div>
          <input
            id="schematic-scrubber"
            type="range"
            min={0}
            max={100}
            value={effectivePct}
            disabled={reducedMotion}
            onChange={(e) => setExplodePct(Number(e.target.value))}
            className="orbit-scrubber"
            aria-label="Spacecraft exploded view percentage"
          />
        </div>
      </div>

      {/* Specification Readout Panel */}
      <div className="flex flex-col justify-between gap-6 lg:col-span-5">
        {/* Layer selector list */}
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {SPACECRAFT_LAYERS.map((layer) => {
            const active = layer.id === selectedLayer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setSelectedId(layer.id)}
                aria-pressed={active}
                className={`flex min-h-[60px] w-full items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-5 py-3 text-left transition-colors last:border-b-0 cursor-pointer ${
                  active
                    ? "bg-[var(--accent-cobalt)] text-white"
                    : "text-[var(--ink-primary)] hover:bg-[var(--bg-canvas)]"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`font-mono-tabular text-xs font-semibold ${
                      active ? "text-white/85" : "text-[var(--accent-cobalt)]"
                    }`}
                  >
                    {layer.index}
                  </span>
                  <div>
                    <p className="font-display text-base font-semibold tracking-[-0.02em]">
                      {layer.name}
                    </p>
                    <p
                      className={`text-xs ${
                        active ? "text-white/80" : "text-[var(--ink-muted)]"
                      }`}
                    >
                      {layer.role}
                    </p>
                  </div>
                </div>
                <span className="font-mono-tabular text-xs" aria-hidden="true">
                  {active ? "●" : "→"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active layer detail card */}
        <div
          className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6"
          aria-live="polite"
        >
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--accent-cobalt)]">
            SUBASSEMBLY {selectedLayer.index} / 04
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--ink-primary)]">
            {selectedLayer.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
            {selectedLayer.summary}
          </p>

          <dl className="mt-6 grid grid-cols-2 border border-[var(--border-hairline)]">
            {selectedLayer.specs.map((spec, idx) => (
              <div
                key={spec.label}
                className={`p-3.5 ${
                  idx % 2 === 0 ? "border-r border-[var(--border-hairline)]" : ""
                } ${idx < 2 ? "border-b border-[var(--border-hairline)]" : ""}`}
              >
                <dt className="font-mono-tabular text-[9px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  {spec.label}
                </dt>
                <dd className="mt-1 font-mono-tabular text-xs font-semibold text-[var(--ink-primary)]">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
