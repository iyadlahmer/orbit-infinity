import { DESTINATIONS } from "@/data/orbit";
import { DestinationCard } from "./DestinationCard";

export function DestinationsSection() {
  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="border-b border-[var(--border-hairline)] py-[var(--space-section)]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-8 md:flex-row md:items-end">
          <div>
            <p className="kicker text-[var(--accent-cobalt)]">
              Flight Catalogue · 2027–2028
            </p>
            <h2
              id="destinations-heading"
              className="heading-section mt-3 text-[var(--ink-primary)]"
            >
              CERTIFIED DESTINATIONS
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-[var(--ink-muted)]">
            Three archival orbital routes calibrated for panoramic observation,
            extended microgravity residency, and lunar surface exploration.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      </div>
    </section>
  );
}
