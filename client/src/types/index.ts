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
