"use client";

import { useEffect, useRef, useState } from "react";
import { EXPEDITION_TIERS, LAUNCH_WINDOWS } from "@/data/orbit";
import {
  OPEN_BOOKING_EVENT,
  type BookingRequestDetail,
} from "@/lib/bookingEvents";

type SubmitState = "idle" | "loading" | "error" | "success";

interface ConfirmationData {
  manifestId: string;
  fullName: string;
  email: string;
  tierName: string;
  flightCode: string;
  launchWindow: string;
  price: string;
}

function generateManifestId(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 3; i += 1) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `ORB-2027-${suffix}`;
}

export function ReservationModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const timerRef = useRef<number | null>(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [tierId, setTierId] = useState(EXPEDITION_TIERS[1].id);
  const [launchWindow, setLaunchWindow] = useState(LAUNCH_WINDOWS[0]);
  const [medicalAck, setMedicalAck] = useState(false);

  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [confirmation, setConfirmation] = useState<ConfirmationData | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleOpenRequest = (event: Event) => {
      const custom = event as CustomEvent<BookingRequestDetail>;
      const detail = custom.detail;

      if (detail?.tierId) {
        const exists = EXPEDITION_TIERS.some((t) => t.id === detail.tierId);
        if (exists) {
          setTierId(detail.tierId);
        }
      }

      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setStatus("idle");
      setAttempted(false);
      setErrorMessage("");
      setConfirmation(null);
      setCopied(false);

      if (!dialog.open) {
        dialog.showModal();
      }
    };

    const handleClose = () => {
      previousFocusRef.current?.focus();
    };

    window.addEventListener(OPEN_BOOKING_EVENT, handleOpenRequest);
    dialog.addEventListener("close", handleClose);

    return () => {
      window.removeEventListener(OPEN_BOOKING_EVENT, handleOpenRequest);
      dialog.removeEventListener("close", handleClose);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const closeModal = () => {
    dialogRef.current?.close();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      closeModal();
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAttempted(true);
    setErrorMessage("");

    const form = formRef.current;
    if (!form || !form.checkValidity()) {
      setStatus("error");
      setErrorMessage(
        "Please complete all required fields and acknowledge medical screening.",
      );
      return;
    }

    setStatus("loading");
    const selectedTier =
      EXPEDITION_TIERS.find((t) => t.id === tierId) ?? EXPEDITION_TIERS[1];

    timerRef.current = window.setTimeout(() => {
      setConfirmation({
        manifestId: generateManifestId(),
        fullName: fullName.trim(),
        email: email.trim(),
        tierName: selectedTier.name,
        flightCode: selectedTier.flightCode,
        launchWindow,
        price: selectedTier.price,
      });
      setStatus("success");
      timerRef.current = null;
    }, 900);
  };

  const handleCopyManifest = async () => {
    if (!confirmation) return;
    try {
      await navigator.clipboard.writeText(confirmation.manifestId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClick={handleBackdropClick}
      aria-labelledby="reservation-dialog-title"
      className="orbit-dialog"
    >
      <div className="flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[var(--border-hairline)] px-6 py-5">
          <div>
            <p className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[var(--accent-cobalt)]">
              {status === "success" ? "MANIFEST CONFIRMED" : "ORBITAL RESERVATION"}
            </p>
            <h2
              id="reservation-dialog-title"
              className="mt-1 font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--ink-primary)]"
            >
              {status === "success" ? "Boarding Pass Issued" : "Reserve Your Flight"}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close reservation dialog"
            className="inline-flex h-[44px] w-[44px] items-center justify-center border border-[var(--border-hairline)] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)] cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {status === "success" && confirmation ? (
            <div className="space-y-6" aria-live="polite">
              <div className="border border-[var(--accent-cobalt)] bg-[var(--accent-cobalt)] p-6 text-white">
                <div className="flex items-start justify-between gap-4 border-b border-white/25 pb-4">
                  <div>
                    <p className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-white/80">
                      Manifest ID
                    </p>
                    <p className="mt-1 font-mono-tabular text-2xl font-bold tracking-[0.06em]">
                      {confirmation.manifestId}
                    </p>
                  </div>
                  <span className="border border-white/40 px-2.5 py-1 font-mono-tabular text-[10px] uppercase tracking-[0.12em]">
                    {confirmation.flightCode}
                  </span>
                </div>

                <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <dt className="font-mono-tabular text-[9px] uppercase tracking-[0.14em] text-white/75">
                      Passenger
                    </dt>
                    <dd className="mt-1 text-sm font-medium">{confirmation.fullName}</dd>
                  </div>
                  <div>
                    <dt className="font-mono-tabular text-[9px] uppercase tracking-[0.14em] text-white/75">
                      Expedition Tier
                    </dt>
                    <dd className="mt-1 text-sm font-medium">{confirmation.tierName}</dd>
                  </div>
                  <div>
                    <dt className="font-mono-tabular text-[9px] uppercase tracking-[0.14em] text-white/75">
                      Launch Window
                    </dt>
                    <dd className="mt-1 text-sm font-medium">{confirmation.launchWindow}</dd>
                  </div>
                  <div>
                    <dt className="font-mono-tabular text-[9px] uppercase tracking-[0.14em] text-white/75">
                      Fare Allocation
                    </dt>
                    <dd className="mt-1 font-mono-tabular text-sm font-semibold">
                      {confirmation.price}
                    </dd>
                  </div>
                </dl>
              </div>

              <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                A provisional telemetry packet has been queued for{" "}
                <strong className="text-[var(--ink-primary)]">{confirmation.email}</strong>.
                No payment has been charged during this reservation hold.
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleCopyManifest}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center border border-[var(--border-hairline)] px-4 font-mono-tabular text-xs uppercase tracking-[0.1em] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)] cursor-pointer"
                >
                  {copied ? "Copied ID ✓" : "Copy Manifest ID"}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center bg-[var(--accent-cobalt)] px-4 font-mono-tabular text-xs font-medium uppercase tracking-[0.1em] text-white transition-colors hover:bg-[var(--accent-cobalt-hover)] cursor-pointer"
                >
                  Print Boarding Pass
                </button>
              </div>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              data-attempted={attempted ? "true" : "false"}
              className="orbit-form space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="orbit-field">
                  <label
                    htmlFor="booking-name"
                    className="orbit-field-label font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="booking-name"
                    name="fullName"
                    type="text"
                    required
                    minLength={2}
                    placeholder="Elena Vance"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    disabled={status === "loading"}
                    className="orbit-input"
                  />
                  <span className="orbit-field-error">
                    Enter your legal passenger name (min 2 chars).
                  </span>
                </div>

                <div className="orbit-field">
                  <label
                    htmlFor="booking-email"
                    className="orbit-field-label font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="booking-email"
                    name="email"
                    type="email"
                    required
                    placeholder="elena@aerospace.org"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === "loading"}
                    className="orbit-input"
                  />
                  <span className="orbit-field-error">
                    Enter a valid email address.
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="orbit-field">
                  <label
                    htmlFor="booking-tier"
                    className="orbit-field-label font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]"
                  >
                    Expedition Tier *
                  </label>
                  <select
                    id="booking-tier"
                    name="tierId"
                    required
                    value={tierId}
                    onChange={(e) => setTierId(e.target.value)}
                    disabled={status === "loading"}
                    className="orbit-input cursor-pointer"
                  >
                    {EXPEDITION_TIERS.map((tier) => (
                      <option key={tier.id} value={tier.id}>
                        {tier.name} — {tier.price}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="orbit-field">
                  <label
                    htmlFor="booking-window"
                    className="orbit-field-label font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]"
                  >
                    Preferred Launch Window *
                  </label>
                  <select
                    id="booking-window"
                    name="launchWindow"
                    required
                    value={launchWindow}
                    onChange={(e) => setLaunchWindow(e.target.value)}
                    disabled={status === "loading"}
                    className="orbit-input cursor-pointer"
                  >
                    {LAUNCH_WINDOWS.map((win) => (
                      <option key={win} value={win}>
                        {win}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="orbit-field">
                <label className="flex min-h-[44px] cursor-pointer items-start gap-3 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 text-sm leading-snug">
                  <input
                    type="checkbox"
                    required
                    checked={medicalAck}
                    onChange={(e) => setMedicalAck(e.target.checked)}
                    disabled={status === "loading"}
                    className="mt-0.5 h-4 w-4 accent-[var(--accent-cobalt)]"
                  />
                  <span className="text-[var(--ink-primary)]">
                    I acknowledge that flight confirmation is subject to Class-III orbital medical clearance and centrifuge orientation.
                  </span>
                </label>
                <span className="orbit-field-error">
                  Medical clearance acknowledgment is required.
                </span>
              </div>

              {/* Polite live feedback region */}
              <div aria-live="polite" className="min-h-[20px]">
                {status === "error" && errorMessage && (
                  <p className="font-mono-tabular text-xs text-[#C81E1E] dark:text-[#FF6B6B]">
                    {errorMessage}
                  </p>
                )}
                {status === "loading" && (
                  <p className="font-mono-tabular text-xs text-[var(--accent-cobalt)]">
                    VERIFYING ORBITAL-07 MANIFEST ALLOCATION…
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-5">
                <p className="font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  PAD 39-C · NO CHARGE TODAY
                </p>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex min-h-[48px] min-w-[210px] items-center justify-center bg-[var(--accent-cobalt)] px-6 font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[var(--accent-cobalt-hover)] active:translate-y-px disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {status === "loading" ? "Verifying Manifest…" : "Confirm Manifest Hold ↗"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
