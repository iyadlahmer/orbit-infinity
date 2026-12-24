"use client";

import { openBookingModal } from "@/lib/bookingEvents";

interface BookFlightButtonProps {
  label?: string;
  tierId?: string;
  destinationId?: string;
  className?: string;
}

export function BookFlightButton({
  label = "Book a Flight ↗",
  tierId,
  destinationId,
  className = "",
}: BookFlightButtonProps) {
  return (
    <button
      type="button"
      onClick={() => openBookingModal({ tierId, destinationId })}
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 bg-[var(--accent-cobalt)] px-5 text-xs font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-[var(--accent-cobalt-hover)] active:translate-y-px cursor-pointer font-mono-tabular whitespace-nowrap ${className}`}
    >
      <span>{label}</span>
    </button>
  );
}
