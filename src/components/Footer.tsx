import { BookFlightButton } from "./BookFlightButton";

export function Footer() {
  return (
    <footer className="bg-[var(--bg-surface)] py-14 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-[var(--border-hairline)] pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-bold tracking-[0.14em] uppercase text-[var(--ink-primary)]">
              ORBIT
            </p>
            <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-[var(--ink-muted)]">
              Commercial orbital expeditions crafted with the clarity of archival
              Swiss aerospace engineering. Launching from Pad 39-C.
            </p>
            <div className="mt-6">
              <BookFlightButton label="Reserve Manifest ↗" />
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#about" className="text-[var(--ink-primary)] hover:text-[var(--accent-cobalt)]">
                  Mission &amp; Earthrise
                </a>
              </li>
              <li>
                <a href="#destinations" className="text-[var(--ink-primary)] hover:text-[var(--accent-cobalt)]">
                  Destinations Catalogue
                </a>
              </li>
              <li>
                <a href="#spacecraft" className="text-[var(--ink-primary)] hover:text-[var(--accent-cobalt)]">
                  Orbital-07 Schematic
                </a>
              </li>
              <li>
                <a href="#expeditions" className="text-[var(--ink-primary)] hover:text-[var(--accent-cobalt)]">
                  Expedition Tiers
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              Launch Control Telemetry
            </p>
            <dl className="mt-4 space-y-2.5 font-mono-tabular text-xs">
              <div className="flex justify-between border-b border-[var(--border-hairline)] pb-2">
                <dt className="text-[var(--ink-muted)]">COORDINATES</dt>
                <dd className="text-[var(--ink-primary)]">28.5721° N, 80.6480° W</dd>
              </div>
              <div className="flex justify-between border-b border-[var(--border-hairline)] pb-2">
                <dt className="text-[var(--ink-muted)]">RADIO FREQ</dt>
                <dd className="text-[var(--ink-primary)]">S-BAND 2287.5 MHZ</dd>
              </div>
              <div className="flex justify-between pb-1">
                <dt className="text-[var(--ink-muted)]">NEXT WINDOW</dt>
                <dd className="text-[var(--accent-cobalt)]">ORBITAL-07 · Q2 2027</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          <span>© 2027 ORBIT AEROSPACE CORP.</span>
          <span>ARCHIVAL EDITION · REV 07</span>
        </div>
      </div>
    </footer>
  );
}
