import { ThemeToggle } from "./ThemeToggle";
import { BookFlightButton } from "./BookFlightButton";
import { MobileNavDrawer } from "./MobileNavDrawer";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Destinations", href: "#destinations" },
  { label: "Expeditions", href: "#expeditions" },
  { label: "Spacecraft", href: "#spacecraft" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 h-[var(--header-height)] w-full border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/92 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Geometric ORBIT Wordmark */}
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-[var(--ink-primary)] no-underline"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="14" cy="14" r="10.5" stroke="currentColor" strokeWidth="1.75" />
            <ellipse
              cx="14"
              cy="14"
              rx="12.5"
              ry="4.5"
              transform="rotate(-24 14 14)"
              stroke="var(--accent-cobalt)"
              strokeWidth="1.75"
            />
            <circle cx="22.5" cy="9" r="2.2" fill="var(--accent-cobalt)" />
          </svg>
          <span className="font-display text-lg font-bold tracking-[0.14em] uppercase">
            ORBIT
          </span>
        </a>

        {/* Center Anchor Links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 md:flex lg:gap-9"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[44px] items-center font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <div className="hidden sm:block">
            <BookFlightButton />
          </div>
          <MobileNavDrawer links={NAV_LINKS} />
        </div>
      </div>
    </header>
  );
}
