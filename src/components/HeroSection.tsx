import { HalftoneAstronaut } from "./HalftoneAstronaut";
import { LaunchCountdown } from "./LaunchCountdown";
import { ScrollProgressRail } from "./ScrollProgressRail";

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="Hero showcase"
      className="relative overflow-x-clip border-b border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-[1440px] px-4 pt-6 pb-12 sm:px-6 sm:pt-10 lg:px-10 lg:pb-16">
        {/* Top editorial telemetry bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4 font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
          <span>ORBITAL ARCHIVE · VOL. VII</span>
          <span>COMMERCIAL SPACEFLIGHT PROGRAM</span>
          <span className="hidden sm:inline">28.5721° N, 80.6480° W</span>
        </div>

        {/* Poster Headline overlapping astronaut visual */}
        <div className="relative mt-4 sm:mt-6">
          <h1 className="hero-infinity relative z-0 select-none text-center sm:text-left">
            INFINITY
          </h1>

          {/* Asymmetric Grid: Left editorial column + Right overlapping astronaut */}
          <div className="relative z-10 mt-6 grid grid-cols-1 items-end gap-10 lg:-mt-28 lg:grid-cols-12 lg:gap-6">
            {/* Left Editorial Column */}
            <div className="order-2 flex flex-col gap-6 lg:order-1 lg:col-span-5 lg:pb-4">
              <div>
                <p className="kicker text-[var(--accent-cobalt)]">
                  The World Isn&apos;t The Limit
                </p>
                <p className="mt-3 max-w-[44ch] text-base leading-relaxed text-[var(--ink-muted)]">
                  Precision-engineered commercial expeditions beyond the Karman line.
                  Depart Cape Sector aboard the reusable Orbital-07 spacecraft for low
                  Earth orbit residency, cislunar loops, and surface stays at
                  Tranquility Base.
                </p>
                <a
                  href="#destinations"
                  className="mt-5 inline-flex min-h-[44px] items-center gap-2 border-b border-[var(--ink-primary)] pb-1 font-mono-tabular text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
                >
                  Explore Destinations <span aria-hidden="true">→</span>
                </a>
              </div>

              {/* Electric Cobalt Launch Telemetry Card */}
              <div className="max-w-[390px]">
                <LaunchCountdown />
              </div>
            </div>

            {/* Right Overlapping Halftone Astronaut Visual */}
            <div className="order-1 lg:order-2 lg:col-span-7 lg:flex lg:justify-end">
              <HalftoneAstronaut />
            </div>
          </div>
        </div>
      </div>

      <ScrollProgressRail />
    </section>
  );
}
