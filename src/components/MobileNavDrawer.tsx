"use client";

import { useEffect, useRef } from "react";
import { openBookingModal } from "@/lib/bookingEvents";

interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

interface MobileNavDrawerProps {
  links: ReadonlyArray<NavLinkItem>;
}

export function MobileNavDrawer({ links }: MobileNavDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      triggerRef.current?.focus();
    };

    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  const openMenu = () => {
    dialogRef.current?.showModal();
  };

  const closeMenu = () => {
    dialogRef.current?.close();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      closeMenu();
    }
  };

  const handleBookClick = () => {
    closeMenu();
    openBookingModal();
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openMenu}
        aria-label="Open navigation menu"
        aria-haspopup="dialog"
        className="inline-flex h-[44px] w-[44px] items-center justify-center border border-[var(--border-hairline)] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)] md:hidden cursor-pointer"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          aria-hidden="true"
        >
          <path d="M3 7h18M3 12h18M3 17h18" />
        </svg>
      </button>

      <dialog
        ref={dialogRef}
        onClick={handleBackdropClick}
        aria-label="Mobile navigation"
        className="orbit-drawer"
      >
        <div className="flex h-full flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-5">
              <span className="font-display text-lg font-bold tracking-[0.14em] uppercase">
                ORBIT
              </span>
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="inline-flex h-[44px] w-[44px] items-center justify-center border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)] cursor-pointer"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <nav aria-label="Mobile primary" className="mt-8 flex flex-col">
              {links.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="flex min-h-[56px] items-center justify-between border-b border-[var(--border-hairline)] font-display text-2xl font-medium tracking-[-0.03em] text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-cobalt)]"
                >
                  <span>{link.label}</span>
                  <span className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-4 border-t border-[var(--border-hairline)] pt-6">
            <button
              type="button"
              onClick={handleBookClick}
              className="flex min-h-[48px] w-full items-center justify-center bg-[var(--accent-cobalt)] px-5 font-mono-tabular text-xs font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-[var(--accent-cobalt-hover)] cursor-pointer"
            >
              Book a Flight ↗
            </button>
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
              ORBITAL 07 · PAD 39-C
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
