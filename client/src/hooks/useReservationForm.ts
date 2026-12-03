import {useCallback, useEffect, useMemo, useReducer} from "react";
import ReservationService from "../services/ReservationService.ts";
import ReservationDraftStorage from "../services/ReservationDraftStorage.ts";
import {ApiRequestError} from "../api/ApiRequestError.ts";
import {RESERVATION_CONFLICT} from "../components/Global_var.ts";
import {normalizePhone} from "../utils/validators.ts";
import {findFirstStepWithError, STEP_ORDER, validateSteps} from "../utils/reservationValidation.ts";
import {
    CabinCode,
    ICabinAvailability,
    IMission,
    IReservationConfirmation,
    IReservationFormValues,
    IReservationPayload,
    ReservationConflictReason,
    ReservationField,
    ReservationFormErrors,
    ReservationStepId,
} from "../types";

// ── State ────────────────────────────────────────────────────────────────────

interface IReservationFormState {
    stepIndex: number;
    values: IReservationFormValues;
    errors: ReservationFormErrors;
    /** Counts rejected attempts, so the view can react to each one — even when the errors are identical. */
    failedAttempts: number;
    submitting: boolean;
    /** A failure that belongs to no particular field: network, rate limit, server error. */
    submitError: string | null;
    confirmation: IReservationConfirmation | null;
}

type ReservationFormAction =
    | { type: 'valuesPatched'; patch: Partial<IReservationFormValues> }
    | { type: 'stepChanged'; stepIndex: number }
    | { type: 'validationFailed'; errors: ReservationFormErrors; stepIndex: number }
    | { type: 'submitStarted' }
    | { type: 'submitFailed'; message: string }
    | { type: 'submitSucceeded'; confirmation: IReservationConfirmation };

const EMPTY_VALUES: IReservationFormValues = {
    mission_id: null,
    cabin_id: null,
    guests: 1,
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    notes: '',
    consent: false,
};

const createInitialState = (): IReservationFormState => {
    const draft = ReservationDraftStorage.load();

    return {
        stepIndex: draft ? Math.min(Math.max(draft.stepIndex, 0), STEP_ORDER.length - 1) : 0,
        // Consent is never restored: agreeing is an action for this visit, not a remembered setting.
        values: draft ? {...EMPTY_VALUES, ...draft.values, consent: false} : EMPTY_VALUES,
        errors: {},
        failedAttempts: 0,
        submitting: false,
        submitError: null,
        confirmation: null,
    };
};

// The single place the form's state changes. Components and the hook below only dispatch.
const reducer = (state: IReservationFormState, action: ReservationFormAction): IReservationFormState => {
    switch (action.type) {
        case 'valuesPatched': {
            // Editing a field clears its error — the message described the old value.
            const errors = {...state.errors};
            for (const field of Object.keys(action.patch) as ReservationField[]) {
                delete errors[field];
            }

            return {...state, values: {...state.values, ...action.patch}, errors, submitError: null};
        }

        case 'stepChanged':
            return {...state, stepIndex: action.stepIndex, submitError: null};

        case 'validationFailed':
            return {
                ...state,
                errors: action.errors,
                failedAttempts: state.failedAttempts + 1,
                stepIndex: action.stepIndex,
                submitting: false,
                submitError: null,
            };

        case 'submitStarted':
            return {...state, submitting: true, submitError: null};

        case 'submitFailed':
            return {...state, submitting: false, submitError: action.message};

        case 'submitSucceeded':
            return {...state, submitting: false, confirmation: action.confirmation};
    }
};

// A 409 names its reason; this is the field the guest has to change to resolve it.
const CONFLICT_FIELD: Record<ReservationConflictReason, ReservationField> = {
    [RESERVATION_CONFLICT.missionClosed]: 'mission_id',
    [RESERVATION_CONFLICT.cabinSoldOut]: 'cabin_id',
    [RESERVATION_CONFLICT.duplicateReservation]: 'email',
};

// Conflicts that mean the availability on screen is out of date.
const STALE_AVAILABILITY_REASONS = new Set<ReservationConflictReason>([
    RESERVATION_CONFLICT.missionClosed,
    RESERVATION_CONFLICT.cabinSoldOut,
]);

/** Turns a failed submit into field errors — empty when the failure is not about any field. */
const toFieldErrors = (error: ApiRequestError): ReservationFormErrors => {
    if (error.reason) {
        return {[CONFLICT_FIELD[error.reason]]: error.message};
    }

    const errors: ReservationFormErrors = {};
    for (const field of Object.keys(EMPTY_VALUES) as ReservationField[]) {
        if (error.fieldErrors[field]) errors[field] = error.fieldErrors[field];
    }

    return errors;
};

// ── Hook ─────────────────────────────────────────────────────────────────────

interface UseReservationFormOptions {
    missions: IMission[];
    /** Cabin requested through the URL (`?cabin=meridian`), applied while no cabin is chosen. */
    preselectedCabin: CabinCode | null;
    /** Called when the server reports that the availability shown to the guest is stale. */
    onAvailabilityStale: () => void;
}

export interface IReservationForm {
    step: ReservationStepId;
    stepIndex: number;
    values: IReservationFormValues;
    errors: ReservationFormErrors;
    /** Increments every time validation rejects an attempt — the cue to move focus to the first error. */
    failedAttempts: number;
    submitting: boolean;
    submitError: string | null;
    confirmation: IReservationConfirmation | null;
    selectedMission: IMission | null;
    selectedCabin: ICabinAvailability | null;
    /** The only way to change a value. Dependent fields (cabin, guests) are kept consistent here. */
    updateValues: (patch: Partial<IReservationFormValues>) => void;
    /** Validates the current step and moves on, or shows its errors. */
    next: () => void;
    back: () => void;
    /** Jumps to an earlier step — the stepper and the "Edit" links. Forward jumps are ignored. */
    goToStep: (stepIndex: number) => void;
    submit: () => Promise<void>;
}

/**
 * All behaviour of the reservation flow: step navigation, validation, keeping dependent
 * fields consistent, the draft in sessionStorage, and submitting. Components only render what
 * this returns and call its methods — no step component owns any logic.
 */
export function useReservationForm({missions, preselectedCabin, onAvailabilityStale}: UseReservationFormOptions): IReservationForm {
    const [state, dispatch] = useReducer(reducer, undefined, createInitialState);
    const {values, stepIndex} = state;

    // Missions are looked up by id on every render and in several handlers — index them once.
    const missionsById = useMemo(() => new Map(missions.map((mission) => [mission.id, mission])), [missions]);

    const selectedMission = values.mission_id !== null ? missionsById.get(values.mission_id) ?? null : null;
    const selectedCabin = selectedMission?.cabins.find((cabin) => cabin.id === values.cabin_id) ?? null;

    const updateValues = useCallback((patch: Partial<IReservationFormValues>) => {
        const next = {...values, ...patch};
        const mission = next.mission_id !== null ? missionsById.get(next.mission_id) : undefined;
        let cabin = mission?.cabins.find((item) => item.id === next.cabin_id);

        // Switching to a mission where the chosen cabin is gone drops the cabin, not the mission.
        if (patch.mission_id !== undefined && cabin && cabin.units_left <= 0) {
            patch = {...patch, cabin_id: null};
            cabin = undefined;
        }

        // A smaller cabin cannot keep a larger party.
        if (cabin && next.guests > cabin.capacity) {
            patch = {...patch, guests: cabin.capacity};
        }

        dispatch({type: 'valuesPatched', patch});
    }, [values, missionsById]);

    // Reconcile with the server's list whenever it (re)loads: a restored draft may point at a
    // mission that has since launched, and a deep link may ask for a cabin by code.
    useEffect(() => {
        if (missions.length === 0) return;

        if (values.mission_id !== null && !missionsById.has(values.mission_id)) {
            dispatch({type: 'valuesPatched', patch: {mission_id: null, cabin_id: null}});
            dispatch({type: 'stepChanged', stepIndex: 0});
            return;
        }

        if (preselectedCabin && values.cabin_id === null) {
            // Cabin types are the same on every mission, so any mission can translate code → id.
            const cabin = missions[0].cabins.find((item) => item.code === preselectedCabin);
            if (cabin) dispatch({type: 'valuesPatched', patch: {cabin_id: cabin.id}});
        }
        // `values` is deliberately not a dependency: this reconciles when the *list* changes,
        // not on every keystroke in the form.
    }, [missions, missionsById, preselectedCabin]);

    // Persist the draft until the reservation is made.
    useEffect(() => {
        if (state.confirmation) return;

        ReservationDraftStorage.save({stepIndex, values});
    }, [stepIndex, values, state.confirmation]);

    const next = useCallback(() => {
        const errors = validateSteps([STEP_ORDER[stepIndex]], values, selectedCabin);

        if (Object.keys(errors).length > 0) {
            dispatch({type: 'validationFailed', errors, stepIndex});
            return;
        }

        dispatch({type: 'stepChanged', stepIndex: Math.min(stepIndex + 1, STEP_ORDER.length - 1)});
    }, [stepIndex, values, selectedCabin]);

    const back = useCallback(() => {
        dispatch({type: 'stepChanged', stepIndex: Math.max(stepIndex - 1, 0)});
    }, [stepIndex]);

    const goToStep = useCallback((target: number) => {
        if (target >= 0 && target < stepIndex) {
            dispatch({type: 'stepChanged', stepIndex: target});
        }
    }, [stepIndex]);

    const submit = useCallback(async () => {
        if (state.submitting) return; // a double click must not create two requests

        // Everything is validated again, not just the last step: values restored from a draft
        // or changed by a stale-availability refresh have not been through "Continue".
        const errors = validateSteps(STEP_ORDER, values, selectedCabin);
        const invalidStep = findFirstStepWithError(errors);

        if (invalidStep !== null || values.mission_id === null || values.cabin_id === null) {
            dispatch({type: 'validationFailed', errors, stepIndex: invalidStep ?? 0});
            return;
        }

        const payload: IReservationPayload = {
            mission_id: values.mission_id,
            cabin_id: values.cabin_id,
            guests: values.guests,
            first_name: values.first_name.trim(),
            last_name: values.last_name.trim(),
            email: values.email.trim(),
            phone: normalizePhone(values.phone),
            notes: values.notes.trim() || undefined,
            consent: values.consent,
        };

        dispatch({type: 'submitStarted'});

        try {
            const confirmation = await ReservationService.createReservation(payload);

            ReservationDraftStorage.clear();
            dispatch({type: 'submitSucceeded', confirmation});
        } catch (caught) {
            const error = ApiRequestError.from(caught);
            const fieldErrors = toFieldErrors(error);
            const errorStep = findFirstStepWithError(fieldErrors);

            if (error.reason && STALE_AVAILABILITY_REASONS.has(error.reason)) {
                onAvailabilityStale();
            }

            // If the server pointed at a field, take the guest to it; otherwise the failure is
            // about the request itself and is shown next to the submit button, ready to retry.
            if (errorStep !== null) {
                dispatch({type: 'validationFailed', errors: fieldErrors, stepIndex: errorStep});
            } else {
                dispatch({type: 'submitFailed', message: error.message});
            }
        }
    }, [state.submitting, values, selectedCabin, onAvailabilityStale]);

    return {
        step: STEP_ORDER[stepIndex],
        stepIndex,
        values,
        errors: state.errors,
        failedAttempts: state.failedAttempts,
        submitting: state.submitting,
        submitError: state.submitError,
        confirmation: state.confirmation,
        selectedMission,
        selectedCabin,
        updateValues,
        next,
        back,
        goToStep,
        submit,
    };
}
