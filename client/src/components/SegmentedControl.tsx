import {useId} from "react";

interface ISegmentOption<T extends string> {
    value: T;
    label: string;
}

interface SegmentedControlProps<T extends string> {
    /** Accessible name of the group, e.g. "Light". */
    label: string;
    options: ISegmentOption<T>[];
    value: T;
    onChange: (value: T) => void;
    className?: string;
}

/**
 * A row of mutually exclusive choices. Built on real radio inputs, so arrow-key navigation,
 * focus handling and screen-reader semantics come from the browser instead of being re-implemented.
 */
export default function SegmentedControl<T extends string>({label, options, value, onChange, className = ''}: SegmentedControlProps<T>) {
    const name = useId();

    return (
        <fieldset className={className}>
            <legend className="eyebrow mb-3 text-dim">{label}</legend>

            <div className="inline-flex rounded-full border border-line-strong p-1">
                {options.map((option) => (
                    <label key={option.value} className="relative cursor-pointer">
                        <input
                            type="radio"
                            name={name}
                            value={option.value}
                            checked={option.value === value}
                            onChange={() => onChange(option.value)}
                            className="peer sr-only"
                        />
                        <span className="block rounded-full px-4 py-2 text-sm text-mist transition-colors duration-300 peer-checked:bg-starlight peer-checked:text-void peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-dawn">
                            {option.label}
                        </span>
                    </label>
                ))}
            </div>
        </fieldset>
    );
}
