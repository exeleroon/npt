import {validate, validators} from "./validators.ts";
import {FIELD_LIMITS} from "../components/Global_var.ts";
import {RESERVE} from "../content/reserveContent.ts";
import {
    ICabinAvailability,
    IReservationFormValues,
    ReservationField,
    ReservationFormErrors,
    ReservationStepId,
} from "../types";

// Which fields each step owns. Used to validate one step at a time, and to find the step a
// server-side field error belongs to.
export const STEP_FIELDS: Record<ReservationStepId, ReservationField[]> = {
    mission: ['mission_id'],
    cabin: ['cabin_id', 'guests'],
    guest: ['first_name', 'last_name', 'email', 'phone', 'notes'],
    confirm: ['consent'],
};

export const STEP_ORDER: ReservationStepId[] = ['mission', 'cabin', 'guest', 'confirm'];

type FieldValidator = (values: IReservationFormValues, cabin: ICabinAvailability | null) => string | null;

const name = (label: string) => [validators.required(label), validators.maxLength(FIELD_LIMITS.name, label)];

// One rule set per field. These mirror the backend chain in routes/index.ts — they exist for
// instant feedback; the API checks everything again.
const FIELD_VALIDATORS: Record<ReservationField, FieldValidator> = {
    mission_id: (values) => (values.mission_id === null ? RESERVE.errors.mission : null),

    cabin_id: (values, cabin) => {
        if (values.cabin_id === null || !cabin) return RESERVE.errors.cabin;
        if (cabin.units_left <= 0) return RESERVE.errors.cabinSoldOut;
        return null;
    },

    guests: (values, cabin) => {
        if (!cabin) return null; // reported on cabin_id
        if (values.guests < 1 || values.guests > cabin.capacity) return RESERVE.guestsHelper(cabin.capacity);
        return null;
    },

    first_name: (values) => validate(values.first_name, name(RESERVE.fields.first_name)),
    last_name: (values) => validate(values.last_name, name(RESERVE.fields.last_name)),

    email: (values) => validate(values.email, [
        validators.required(RESERVE.fields.email),
        validators.maxLength(FIELD_LIMITS.email, RESERVE.fields.email),
        validators.email(),
    ]),

    phone: (values) => validate(values.phone, [validators.required(RESERVE.fields.phone), validators.phone()]),

    notes: (values) => validate(values.notes, [validators.maxLength(FIELD_LIMITS.notes, 'Notes')]),

    consent: (values) => (values.consent ? null : RESERVE.errors.consent),
};

/** Errors of the given steps' fields; an empty object means they are valid. */
export const validateSteps = (
    steps: ReservationStepId[],
    values: IReservationFormValues,
    cabin: ICabinAvailability | null
): ReservationFormErrors => {
    const errors: ReservationFormErrors = {};

    for (const step of steps) {
        for (const field of STEP_FIELDS[step]) {
            const error = FIELD_VALIDATORS[field](values, cabin);
            if (error) errors[field] = error;
        }
    }

    return errors;
};

/** Index of the earliest step that owns one of the errored fields, or null if none does. */
export const findFirstStepWithError = (errors: ReservationFormErrors): number | null => {
    const index = STEP_ORDER.findIndex((step) => STEP_FIELDS[step].some((field) => errors[field]));

    return index === -1 ? null : index;
};
