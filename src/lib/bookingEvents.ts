export interface BookingRequestDetail {
  tierId?: string;
  destinationId?: string;
}

export const OPEN_BOOKING_EVENT = "orbit:open-booking";

export function openBookingModal(detail: BookingRequestDetail = {}): void {
  if (typeof window === "undefined") {
    return;
  }
  window.dispatchEvent(
    new CustomEvent<BookingRequestDetail>(OPEN_BOOKING_EVENT, { detail }),
  );
}
