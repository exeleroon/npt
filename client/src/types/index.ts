import {RESERVATION_CONFLICT} from "../components/Global_var.ts";

// ── API envelope ─────────────────────────────────────────────────────────────

export interface IApiResponse<T> {
    data: T;
    message?: string;
    success: true;
}

export interface IFieldError {
    path: string;
    msg: string;
}

export type ReservationConflictReason = typeof RESERVATION_CONFLICT[keyof typeof RESERVATION_CONFLICT];

export interface IApiErrorBody {
    message: string;
    errors: IFieldError[];
    error_data: { reason?: ReservationConflictReason };
    success: false;
}

// ── Domain ───────────────────────────────────────────────────────────────────

export type CabinCode = 'horizon' | 'meridian' | 'zenith';

export interface ICabinAvailability {
    id: number;
    code: CabinCode;
    name: string;
    capacity: number;
    units_left: number;
}

export interface IMission {
    id: number;
    code: string;
    launch_date: string; // 'YYYY-MM-DD'
    return_date: string; // 'YYYY-MM-DD'
    cabins: ICabinAvailability[];
}

export interface IReservationPayload {
    mission_id: number;
    cabin_id: number;
    guests: number;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    notes?: string;
    consent: boolean;
}

export interface IReservationConfirmation {
    reference: string;
    status: string;
    guests: number;
    first_name: string;
    last_name: string;
    email: string;
    mission: Pick<IMission, 'code' | 'launch_date' | 'return_date'>;
    cabin: Pick<ICabinAvailability, 'code' | 'name'>;
    created_at: string;
}

// ── Reservation form ─────────────────────────────────────────────────────────

/**
 * What the form holds while the guest fills it in. The keys are the API's field names on
 * purpose: a validation error from the server (`errors[].path`) lands on the right input
 * without any mapping table.
 */
export interface IReservationFormValues {
    mission_id: number | null;
    cabin_id: number | null;
    guests: number;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    notes: string;
    consent: boolean;
}

export type ReservationField = keyof IReservationFormValues;

export type ReservationFormErrors = Partial<Record<ReservationField, string>>;

export type ReservationStepId = 'mission' | 'cabin' | 'guest' | 'confirm';

/** Loading state of a request, as a discriminated union — no impossible combinations of flags. */
export type RequestState<T> =
    | { status: 'loading' }
    | { status: 'error'; message: string }
    | { status: 'success'; data: T };
