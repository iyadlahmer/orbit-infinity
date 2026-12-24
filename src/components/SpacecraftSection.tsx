import { SpacecraftSchematic } from "./SpacecraftSchematic";

export function SpacecraftSection() {
  return (
    <section
      id="spacecraft"
      aria-labelledby="spacecraft-heading"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-[var(--space-section)]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-8 md:flex-row md:items-end">
          <div>
            <p className="kicker text-[var(--accent-cobalt)]">
              Technical Schematic · Rev 4.2
            </p>
            <h2
              id="spacecraft-heading"
              className="heading-section mt-3 text-[var(--ink-primary)]"
            >
              ORBITAL-07 ARCHITECTURE
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-[var(--ink-muted)]">
            Inspect each modular subassembly of our reusable passenger vessel.
            Scrub from assembled launch configuration to full exploded view or
            select any layer to inspect flight tolerances.
          </p>
        </div>

        <div className="mt-10">
          <SpacecraftSchematic />
        </div>
      </div>
    </section>
  );
}
