export const RESERVATION_STATUS = {
    pending: 'pending',
    confirmed: 'confirmed',
    cancelled: 'cancelled',
} as const;

// Machine-readable reason sent next to a 409, so the client can react (send the guest back
// to the cabin step, highlight the email) without parsing the human-readable message.
export const RESERVATION_CONFLICT = {
    missionClosed: 'mission_closed',
    cabinSoldOut: 'cabin_sold_out',
    duplicateReservation: 'duplicate_reservation',
} as const;

// Upper bound of the `guests` field. The real limit is the chosen cabin's capacity and is
// checked in ReservationService; this only rejects nonsense before it reaches the database.
export const MAX_GUESTS_PER_RESERVATION = 4;

export const FIELD_LIMITS = {
    name: 80,
    email: 254,
    notes: 1000,
} as const;

// E.164: "+", country code, 8–15 digits in total. Checked after separators are stripped.
export const PHONE_REGEX = /^\+[1-9]\d{7,14}$/;

// Reservation reference shown to the guest, e.g. "VO-7K2M9QXA". The alphabet has no
// 0/O/1/I/L, so a code read over the phone cannot be mistyped into another valid one.
export const REFERENCE_PREFIX = 'VO-';
export const REFERENCE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export const REFERENCE_LENGTH = 8;

export const RESERVATION_RATE_LIMIT = {
    windowMs: 15 * 60 * 1000,
    maxRequests: 10,
} as const;
