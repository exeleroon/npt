import React, {forwardRef, useId} from "react";
import {getErrorId} from "./FormField.tsx";

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label: React.ReactNode;
    error?: string;
    containerClassName?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
    ({label, error, containerClassName = '', className = '', id, ...props}, ref) => {
        const uniqueId = useId();
        const checkboxId = id || `checkbox-${uniqueId}`;

        return (
            <div className={containerClassName}>
                {/* The whole row is the label, so the click/touch target is the full line of text. */}
                <label htmlFor={checkboxId} className="flex cursor-pointer items-start gap-3 text-sm text-mist">
                    <input
                        ref={ref}
                        id={checkboxId}
                        type="checkbox"
                        aria-invalid={!!error}
                        aria-describedby={error ? getErrorId(checkboxId) : undefined}
                        className={`mt-0.5 size-5 shrink-0 cursor-pointer rounded accent-dawn ${className}`}
                        {...props}
                    />
                    <span>{label}</span>
                </label>

                {error && (
                    <p id={getErrorId(checkboxId)} role="alert" className="mt-2 text-sm text-alert">{error}</p>
                )}
            </div>
        );
    }
);

Checkbox.displayName = 'Checkbox';

export default Checkbox;
