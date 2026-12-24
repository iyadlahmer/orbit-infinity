import { FLIGHT_STEPS } from "@/data/orbit";

export function FlightStrip() {
  return (
    <section
      aria-label="Three-step flight process"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {FLIGHT_STEPS.map((step, idx) => (
            <div
              key={step.number}
              className={`flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] p-6 sm:p-8 lg:border-b-0 ${
                idx < 3 ? "lg:border-r lg:border-[var(--border-hairline)]" : ""
              } ${idx % 2 === 0 ? "sm:border-r sm:border-[var(--border-hairline)]" : ""}`}
            >
              <div className="flex items-start justify-between">
                <span className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[var(--accent-cobalt)]">
                  {step.number}
                </span>
                <span
                  className="font-mono-tabular text-[10px] text-[var(--ink-muted)]"
                  aria-hidden="true"
                >
                  / 03
                </span>
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold leading-tight tracking-[-0.02em] text-[var(--ink-primary)]">
                  {step.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}

          {/* Rightmost monochrome archival lunar surface tile */}
          <div className="group relative min-h-[220px] overflow-hidden bg-[#0A0C12]">
            <svg
              viewBox="0 0 360 260"
              className="zoom-frame-img h-full w-full block object-cover"
              role="img"
              aria-label="Monochrome archival cratered lunar surface photograph"
            >
              <rect width="360" height="260" fill="#101218" />
              <circle cx="180" cy="240" r="220" fill="#2A2D36" />
              <circle cx="180" cy="240" r="200" fill="#1E2028" />
              {/* High-contrast crater formations */}
              <ellipse cx="110" cy="145" rx="46" ry="26" fill="#0D0F14" />
              <ellipse cx="110" cy="145" rx="46" ry="26" fill="none" stroke="#9EA2AD" strokeWidth="2.5" opacity="0.55" />
              <ellipse cx="242" cy="122" rx="34" ry="20" fill="#0D0F14" />
              <ellipse cx="242" cy="122" rx="34" ry="20" fill="none" stroke="#C8CBD4" strokeWidth="2" opacity="0.5" />
              <ellipse cx="192" cy="196" rx="68" ry="30" fill="#0A0B0F" />
              <ellipse cx="192" cy="196" rx="68" ry="30" fill="none" stroke="#E2E4EC" strokeWidth="2.5" opacity="0.45" />
              <ellipse cx="294" cy="192" rx="22" ry="12" fill="#0A0B0F" />
              <ellipse cx="64" cy="204" rx="18" ry="10" fill="#0A0B0F" />
              {/* Fine surface grit dots */}
              <g fill="#E6E8EF" opacity="0.35">
                <circle cx="42" cy="78" r="1.2" />
                <circle cx="96" cy="52" r="1" />
                <circle cx="164" cy="68" r="1.5" />
                <circle cx="222" cy="48" r="1" />
                <circle cx="308" cy="72" r="1.4" />
                <circle cx="148" cy="112" r="1.2" />
                <circle cx="276" cy="156" r="1.5" />
              </g>
              {/* Swiss corner crosshairs */}
              <path d="M18 18h14M18 18v14M342 18h-14M342 18v14M18 242h14M18 242v-14M342 242h-14M342 242v-14" stroke="#F4F3EE" strokeWidth="1" opacity="0.5" />
            </svg>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent px-4 py-3 font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-white/90">
              <span>ARCHIVE · LRO-04</span>
              <span>MARE TRANQUILLITATIS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
