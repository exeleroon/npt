import type {Pool, PoolClient} from 'pg';
import {RESERVATION_STATUS} from '../Global_var.js';

// A model method runs either on the shared pool or on the client that owns a transaction.
export type DbExecutor = Pool | PoolClient;

export type ReservationStatus = typeof RESERVATION_STATUS[keyof typeof RESERVATION_STATUS];

// One entry of the `errors` array in an error response: which field, and what is wrong.
export interface IFieldError {
    path: string;
    msg: string;
}

export interface IMission {
    id: number;
    code: string;
    launch_date: string; // 'YYYY-MM-DD'
    return_date: string; // 'YYYY-MM-DD'
}

export interface ICabin {
    id: number;
    code: string;
    name: string;
    capacity: number;
    units_total: number;
}

export interface ICabinAvailability {
    id: number;
    code: string;
    name: string;
    capacity: number;
    units_left: number;
}

export interface IMissionWithCabins extends IMission {
    cabins: ICabinAvailability[];
}

// Flat row of the missions × cabins availability query, grouped by MissionService.
export interface IMissionCabinRow {
    mission_id: number;
    mission_code: string;
    launch_date: string;
    return_date: string;
    cabin_id: number;
    cabin_code: string;
    cabin_name: string;
    capacity: number;
    units_left: number;
}

// What the client is allowed to send. Everything else in the body is dropped by the controller.
export interface IReservationCreateData {
    mission_id: number;
    cabin_id: number;
    guests: number;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    notes?: string;
}

// What is written to the table: the guest's input plus the fields the server decides.
export interface IReservationInsertData extends IReservationCreateData {
    reference: string;
    status: ReservationStatus;
}

// The columns the database fills in on insert, returned to the service.
export interface IReservationCreated {
    id: number;
    created_at: Date; // TIMESTAMPTZ — serialised to an ISO string by res.json()
}

// The confirmation returned to the guest — no internal ids, only what the last step shows.
export interface IReservationConfirmation {
    reference: string;
    status: ReservationStatus;
    guests: number;
    first_name: string;
    last_name: string;
    email: string;
    mission: Pick<IMission, 'code' | 'launch_date' | 'return_date'>;
    cabin: Pick<ICabin, 'code' | 'name'>;
    created_at: Date; // TIMESTAMPTZ — serialised to an ISO string by res.json()
}
