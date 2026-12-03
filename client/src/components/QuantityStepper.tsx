import {useId} from "react";
import Icon from "./Icon.tsx";

interface QuantityStepperProps {
    label: string;
    value: number;
    min: number;
    max: number;
    onChange: (value: number) => void;
    helperText?: string;
    className?: string;
}

const STEP_BUTTON_CLASS = 'grid size-11 place-items-center rounded-full border border-line-strong text-starlight '
    + 'transition-colors duration-300 hover:border-starlight/60 '
    + 'aria-disabled:cursor-not-allowed aria-disabled:opacity-35 aria-disabled:hover:border-line-strong';

/** "− 2 +" counter for small whole numbers, bounded by min and max. */
export default function QuantityStepper({label, value, min, max, onChange, helperText, className = ''}: QuantityStepperProps) {
    const id = useId();
    const labelId = `${id}-label`;

    const atMin = value <= min;
    const atMax = value >= max;

    // The buttons at a limit are aria-disabled, not disabled: a natively disabled button drops
    // keyboard focus to <body> the moment the limit is reached, mid-interaction.
    const decrease = () => {
        if (!atMin) onChange(value - 1);
    };

    const increase = () => {
        if (!atMax) onChange(value + 1);
    };

    return (
        <div role="group" aria-labelledby={labelId} className={className}>
            <p id={labelId} className="eyebrow mb-3 text-mist">{label}</p>

            <div className="flex items-center gap-4">
                <button
                    type="button"
                    onClick={decrease}
                    aria-disabled={atMin}
                    aria-label={`Fewer ${label.toLowerCase()}`}
                    className={STEP_BUTTON_CLASS}
                >
                    <Icon name="minus" size={18}/>
                </button>

                {/* aria-live: the new number is read out after each press. */}
                <output aria-live="polite" className="min-w-8 text-center font-display text-3xl font-light tabular-nums">
                    {value}
                </output>

                <button
                    type="button"
                    onClick={increase}
                    aria-disabled={atMax}
                    aria-label={`More ${label.toLowerCase()}`}
                    className={STEP_BUTTON_CLASS}
                >
                    <Icon name="plus" size={18}/>
                </button>
            </div>

            {helperText && <p className="mt-3 text-sm text-dim">{helperText}</p>}
        </div>
    );
}
