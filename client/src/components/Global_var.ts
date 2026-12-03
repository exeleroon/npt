export const ROUTES = {
    home: '/',
    reserve: '/reserve',
} as const;

// Hosted backends on free plans may sleep; the first request can take a while to wake them.
export const API_TIMEOUT_MS = 25_000;

// ── Reservation rules ────────────────────────────────────────────────────────
// These mirror backend/Global_var.ts. The form checks them for instant feedback only —
// the API enforces every one of them again.

export const MAX_GUESTS_PER_RESERVATION = 4;

export const FIELD_LIMITS = {
    name: 80,
    email: 254,
    notes: 1000,
} as const;

// E.164: "+", country code, 8–15 digits in total. Checked after separators are stripped.
export const PHONE_REGEX = /^\+[1-9]\d{7,14}$/;
export const PHONE_SEPARATORS_REGEX = /[\s().-]/g;

// `error_data.reason` of a 409 from POST /reservations.
export const RESERVATION_CONFLICT = {
    missionClosed: 'mission_closed',
    cabinSoldOut: 'cabin_sold_out',
    duplicateReservation: 'duplicate_reservation',
} as const;

// ── Motion ───────────────────────────────────────────────────────────────────
// The same curve as --ease-out-expo in globals.css, for animations driven from JS.
export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
