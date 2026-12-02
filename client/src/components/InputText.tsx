import React, {forwardRef, useId} from "react";
import FormField, {CONTROL_CLASS, getDescribedBy} from "./FormField.tsx";

interface InputTextProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
    helperText?: string;
    containerClassName?: string;
}

const InputText = forwardRef<HTMLInputElement, InputTextProps>(
    ({label, error, helperText, containerClassName, className = '', type = 'text', required, id, ...props}, ref) => {
        const uniqueId = useId();
        const inputId = id || `input-${uniqueId}`;

        return (
            <FormField
                controlId={inputId}
                label={label}
                error={error}
                helperText={helperText}
                required={required}
                className={containerClassName}
            >
                <input
                    ref={ref}
                    id={inputId}
                    type={type}
                    required={required}
                    aria-invalid={!!error}
                    aria-describedby={getDescribedBy(inputId, error, helperText)}
                    className={`${CONTROL_CLASS} ${className}`}
                    {...props}
                />
            </FormField>
        );
    }
);

InputText.displayName = 'InputText';

export default InputText;
