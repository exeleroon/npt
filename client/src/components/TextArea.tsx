import React, {forwardRef, useId} from "react";
import FormField, {CONTROL_CLASS, getDescribedBy} from "./FormField.tsx";

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string;
    error?: string;
    helperText?: string;
    containerClassName?: string;
}

const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
    ({label, error, helperText, containerClassName, className = '', rows = 4, required, id, ...props}, ref) => {
        const uniqueId = useId();
        const textAreaId = id || `textarea-${uniqueId}`;

        return (
            <FormField
                controlId={textAreaId}
                label={label}
                error={error}
                helperText={helperText}
                required={required}
                className={containerClassName}
            >
                <textarea
                    ref={ref}
                    id={textAreaId}
                    rows={rows}
                    required={required}
                    aria-invalid={!!error}
                    aria-describedby={getDescribedBy(textAreaId, error, helperText)}
                    className={`${CONTROL_CLASS} resize-y ${className}`}
                    {...props}
                />
            </FormField>
        );
    }
);

TextArea.displayName = 'TextArea';

export default TextArea;
