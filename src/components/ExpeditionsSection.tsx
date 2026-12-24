import { EXPEDITION_TIERS } from "@/data/orbit";
import { BoardingPassCard } from "./BoardingPassCard";

export function ExpeditionsSection() {
  return (
    <section
      id="expeditions"
      aria-labelledby="expeditions-heading"
      className="border-b border-[var(--border-hairline)] py-[var(--space-section)]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-8 md:flex-row md:items-end">
          <div>
            <p className="kicker text-[var(--accent-cobalt)]">
              Passenger Manifest · Perforated Passes
            </p>
            <h2
              id="expeditions-heading"
              className="heading-section mt-3 text-[var(--ink-primary)]"
            >
              EXPEDITION TIERS
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-[var(--ink-muted)]">
            Detach a boarding stub to hold your preferred flight tier and launch
            window. All manifests include medical orientation and suit tailoring.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-6">
          {EXPEDITION_TIERS.map((tier) => (
            <BoardingPassCard key={tier.id} tier={tier} />
          ))}
        </div>
      </div>
    </section>
  );
}
