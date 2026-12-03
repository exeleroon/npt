import {ReservationStepId} from "../types";

export interface IReservationStep {
    id: ReservationStepId;
    /** Short name in the stepper. */
    label: string;
    /** Heading of the step itself. */
    title: string;
    lead: string;
}

export const RESERVATION_STEPS: IReservationStep[] = [
    {
        id: 'mission',
        label: 'Mission date',
        title: 'Choose your launch window',
        lead: 'Six missions fly in 2031. Each is seven nights, door to door.',
    },
    {
        id: 'cabin',
        label: 'Cabin',
        title: 'Choose your cabin',
        lead: 'Availability is shown for the mission you selected.',
    },
    {
        id: 'guest',
        label: 'Guest details',
        title: 'Who should we contact?',
        lead: 'One lead guest per reservation. We collect the rest of your party later, in person.',
    },
    {
        id: 'confirm',
        label: 'Confirmation',
        title: 'Review and confirm',
        lead: 'Check the details below. Nothing is charged today.',
    },
];

export const RESERVE = {
    eyebrow: 'Reservation',
    back: 'Back',
    next: 'Continue',
    submit: 'Confirm reservation',
    submitting: 'Reserving your cabin…',
    edit: 'Edit',

    loading: 'Loading the 2031 launch calendar…',
    loadErrorTitle: 'We could not load the launch calendar',
    retry: 'Try again',
    emptyTitle: 'Every 2031 mission has launched',
    emptyBody: 'New dates are announced each spring. Our concierge can add you to the list.',

    cabinsLeft: (count: number) => (count === 1 ? '1 cabin left' : `${count} cabins left`),
    unitsLeft: (count: number) => (count === 1 ? 'Last one' : `${count} left`),
    soldOut: 'Fully reserved',
    returns: 'returns',

    guestsLabel: 'Guests',
    guestsHelper: (capacity: number) => `This cabin accommodates up to ${capacity}.`,

    fields: {
        first_name: 'First name',
        last_name: 'Last name',
        email: 'Email',
        phone: 'Phone',
        phoneHelper: 'International format, e.g. +1 415 555 0132',
        notes: 'Anything we should know?',
        notesHelper: 'Optional — dietary needs, accessibility, a special occasion.',
        consent: 'I agree to be contacted by Veyra Orbital about this reservation.',
    },

    errors: {
        mission: 'Please choose a mission',
        cabin: 'Please choose a cabin',
        cabinSoldOut: 'That cabin has just been reserved. Please choose another.',
        consent: 'Please accept to continue',
    },

    summary: {
        title: 'Your reservation',
        mission: 'Mission',
        dates: 'Dates',
        cabin: 'Cabin',
        guests: 'Guests',
        guest: 'Lead guest',
        contact: 'Contact',
        notes: 'Notes',
        estimate: 'Estimate',
        estimateNote: 'Indicative, per stay. No payment is taken today.',
        empty: 'Not chosen yet',
    },

    success: {
        eyebrow: 'Reservation received',
        title: (firstName: string) => `Welcome aboard, ${firstName}.`,
        body: (email: string) => `Your cabin is held. A mission concierge will write to ${email} within two working days.`,
        reference: 'Your reference',
        copy: 'Copy',
        copied: 'Copied',
        home: 'Back to the station',
    },
};
