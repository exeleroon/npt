import {PHONE_REGEX, PHONE_SEPARATORS_REGEX} from "../components/Global_var.ts";

export type ValidatorFn = (value: string) => string | null;

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const normalizePhone = (value: string): string => value.replace(PHONE_SEPARATORS_REGEX, '');

export const validators = {
    required: (label = 'This field'): ValidatorFn =>
        (value) => !value?.trim() ? `${label} is required` : null,

    maxLength: (max: number, label = 'This field'): ValidatorFn =>
        (value) => value.trim().length > max ? `${label} must be at most ${max} characters` : null,

    email: (): ValidatorFn =>
        (value) => !emailRegex.test(value?.trim())
            ? 'Please enter a valid email'
            : null,

    phone: (): ValidatorFn =>
        (value) => !PHONE_REGEX.test(normalizePhone(value ?? ''))
            ? 'Use the international format, e.g. +1 415 555 0132'
            : null,

    callback: (fn: (value: string) => boolean, message: string): ValidatorFn =>
        (value) => !fn(value) ? message : null,
};

/** Runs the rules in order and returns the first error, or null when the value is valid. */
export const validate = (value: string, rules: ValidatorFn[]): string | null => {
    for (const rule of rules) {
        const error = rule(value);
        if (error) return error;
    }
    return null;
};
