import React from "react";

interface FormFieldProps {
    /** id of the control inside — links the <label> and the messages to it. */
    controlId: string;
    label: string;
    error?: string;
    helperText?: string;
    required?: boolean;
    className?: string;
    children: React.ReactNode;
}

export const getErrorId = (controlId: string) => `${controlId}-error`;
export const getHelperId = (controlId: string) => `${controlId}-helper`;

/** aria-describedby for a control wrapped in <FormField>: the error wins over the helper text. */
export const getDescribedBy = (controlId: string, error?: string, helperText?: string): string | undefined => {
    if (error) return getErrorId(controlId);
    if (helperText) return getHelperId(controlId);
    return undefined;
};

// Shared look of every text control — kept here so InputText and TextArea cannot drift apart.
export const CONTROL_CLASS = 'w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-base text-starlight '
    + 'placeholder:text-dim transition-colors duration-200 hover:border-line-strong '
    + 'focus:border-dawn focus:outline-none aria-invalid:border-alert';

/**
 * Label + control + message. The one place that knows how a field is laid out and how an
 * error is announced, so InputText, TextArea and any future control stay consistent.
 */
export default function FormField({controlId, label, error, helperText, required, className = '', children}: FormFieldProps) {
    return (
        <div className={className}>
            <label htmlFor={controlId} className="eyebrow mb-2 block text-mist">
                {label}
                {required && <span aria-hidden="true" className="text-dawn"> *</span>}
            </label>

            {children}

            {/* role="alert" makes a screen reader announce the message the moment it appears. */}
            {error && (
                <p id={getErrorId(controlId)} role="alert" className="mt-2 text-sm text-alert">{error}</p>
            )}

            {helperText && !error && (
                <p id={getHelperId(controlId)} className="mt-2 text-sm text-dim">{helperText}</p>
            )}
        </div>
    );
}
