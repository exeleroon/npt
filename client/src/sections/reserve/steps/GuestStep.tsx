import React from "react";
import InputText from "../../../components/InputText.tsx";
import TextArea from "../../../components/TextArea.tsx";
import {FIELD_LIMITS} from "../../../components/Global_var.ts";
import {RESERVE} from "../../../content/reserveContent.ts";
import {IReservationFormValues, ReservationFormErrors} from "../../../types";

interface GuestStepProps {
    values: IReservationFormValues;
    errors: ReservationFormErrors;
    onChange: (patch: Partial<IReservationFormValues>) => void;
}

export default function GuestStep({values, errors, onChange}: GuestStepProps) {
    // Every input's `name` is its key in the form values, so one handler serves them all.
    const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        onChange({[event.target.name]: event.target.value});
    };

    const notesLeft = FIELD_LIMITS.notes - values.notes.length;

    return (
        <div className="grid gap-6 sm:grid-cols-2">
            <InputText
                label={RESERVE.fields.first_name}
                name="first_name"
                value={values.first_name}
                onChange={handleChange}
                error={errors.first_name}
                autoComplete="given-name"
                maxLength={FIELD_LIMITS.name}
                required
            />
            <InputText
                label={RESERVE.fields.last_name}
                name="last_name"
                value={values.last_name}
                onChange={handleChange}
                error={errors.last_name}
                autoComplete="family-name"
                maxLength={FIELD_LIMITS.name}
                required
            />
            <InputText
                label={RESERVE.fields.email}
                name="email"
                type="email"
                inputMode="email"
                value={values.email}
                onChange={handleChange}
                error={errors.email}
                autoComplete="email"
                maxLength={FIELD_LIMITS.email}
                required
            />
            <InputText
                label={RESERVE.fields.phone}
                name="phone"
                type="tel"
                inputMode="tel"
                value={values.phone}
                onChange={handleChange}
                error={errors.phone}
                helperText={RESERVE.fields.phoneHelper}
                autoComplete="tel"
                required
            />
            <TextArea
                label={RESERVE.fields.notes}
                name="notes"
                value={values.notes}
                onChange={handleChange}
                error={errors.notes}
                helperText={`${RESERVE.fields.notesHelper} ${notesLeft} characters left.`}
                maxLength={FIELD_LIMITS.notes}
                containerClassName="sm:col-span-2"
            />
        </div>
    );
}
