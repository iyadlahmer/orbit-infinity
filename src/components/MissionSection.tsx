import { CAPABILITIES, type CapabilityItem } from "@/data/orbit";
import { EarthriseArtwork } from "./EarthriseArtwork";
import { MissionBriefingTrigger } from "./MissionBriefingTrigger";

function CapabilityIcon({ id }: { id: CapabilityItem["id"] }) {
  if (id === "destinations") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(-20 12 12)" stroke="var(--accent-cobalt)" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
    );
  }

  if (id === "spacecraft") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 2L16 10V17L19 20H5L8 17V10L12 2Z" />
        <circle cx="12" cy="10" r="2" stroke="var(--accent-cobalt)" />
        <line x1="9" y1="22" x2="15" y2="22" />
      </svg>
    );
  }

  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="9" r="5" />
      <path d="M9 8.5C10.5 7 13.5 7 15 8.5" stroke="var(--accent-cobalt)" />
      <path d="M5 20C5 16.5 8 14.5 12 14.5C16 14.5 19 16.5 19 20" />
    </svg>
  );
}

export function MissionSection() {
  return (
    <section
      id="about"
      aria-labelledby="mission-heading"
      className="border-b border-[var(--border-hairline)] py-[var(--space-section)]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-4">
            <div>
              <p className="kicker text-[var(--accent-cobalt)]">Our Mission</p>
              <h2
                id="mission-heading"
                className="heading-editorial mt-4 text-[var(--ink-primary)]"
              >
                OPENING THE UNIVERSE TO A NEW GENERATION OF EXPLORERS
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                Orbit merges archival aerospace discipline with next-generation
                reusable propulsion. Every trajectory is planned with quiet precision
                so civilian explorers experience the Overview Effect safely and
                unhurriedly.
              </p>
              <a
                href="#spacecraft"
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 border-b border-[var(--ink-primary)] pb-1 font-mono-tabular text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
              >
                Learn More <span aria-hidden="true">↗</span>
              </a>
            </div>

            <MissionBriefingTrigger />
          </div>

          {/* Center Column: Tall Cobalt & Halftone Earthrise */}
          <div className="lg:col-span-4">
            <EarthriseArtwork />
          </div>

          {/* Right Column: Three Stacked Capability Rows */}
          <div className="flex flex-col border-t border-[var(--border-hairline)] lg:col-span-4 lg:border-t-0 lg:border-l lg:border-[var(--border-hairline)] lg:pl-8">
            {CAPABILITIES.map((cap, idx) => (
              <div
                key={cap.id}
                className={`flex flex-1 flex-col justify-between gap-5 py-7 ${
                  idx < CAPABILITIES.length - 1
                    ? "border-b border-[var(--border-hairline)]"
                    : "pb-0"
                } ${idx === 0 ? "lg:pt-0" : ""}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]">
                    <CapabilityIcon id={cap.id} />
                  </span>
                  <span className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[var(--accent-cobalt)]">
                    {cap.metric}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {cap.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
