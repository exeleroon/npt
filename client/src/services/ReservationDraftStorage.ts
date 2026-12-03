import {IReservationFormValues} from "../types";

const STORAGE_KEY = 'veyra.reservation-draft.v1';

export interface IReservationDraft {
    stepIndex: number;
    values: IReservationFormValues;
}

/**
 * Keeps an unfinished reservation across a page refresh. sessionStorage, not localStorage:
 * the draft holds a name, an email and a phone number, so it must not outlive the tab.
 */
export default class ReservationDraftStorage {
    static load(): IReservationDraft | null {
        try {
            const raw = sessionStorage.getItem(STORAGE_KEY);
            if (!raw) return null;

            const draft: unknown = JSON.parse(raw);

            // Stored data is untrusted (older version, edited by hand) — check its shape before use.
            if (!ReservationDraftStorage.isDraft(draft)) {
                ReservationDraftStorage.clear();
                return null;
            }

            return draft;
        } catch (error) {
            // Storage disabled or corrupted JSON: the form simply starts empty.
            console.warn('Reservation draft could not be restored:', error);
            return null;
        }
    }

    static save(draft: IReservationDraft): void {
        try {
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
        } catch (error) {
            // Private mode / quota — losing the draft on refresh is acceptable, breaking the form is not.
            console.warn('Reservation draft could not be saved:', error);
        }
    }

    static clear(): void {
        try {
            sessionStorage.removeItem(STORAGE_KEY);
        } catch (error) {
            console.warn('Reservation draft could not be cleared:', error);
        }
    }

    private static isDraft(value: unknown): value is IReservationDraft {
        if (typeof value !== 'object' || value === null) return false;

        const draft = value as Partial<IReservationDraft>;
        const values = draft.values as Partial<IReservationFormValues> | undefined;

        return typeof draft.stepIndex === 'number'
            && typeof values === 'object' && values !== null
            && typeof values.guests === 'number'
            && typeof values.first_name === 'string'
            && typeof values.last_name === 'string'
            && typeof values.email === 'string'
            && typeof values.phone === 'string'
            && typeof values.notes === 'string';
    }
}
