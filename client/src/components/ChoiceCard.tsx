import React from "react";

interface ChoiceCardProps {
    /** Radio group name — the same for every card of one question. */
    name: string;
    value: string | number;
    checked: boolean;
    disabled?: boolean;
    onSelect: () => void;
    className?: string;
    children: React.ReactNode;
}

/**
 * A large selectable card. Underneath it is a native radio input, so one Tab stop per group,
 * arrow keys to move between options and "1 of 3, selected" announcements all come for free.
 */
export default function ChoiceCard({name, value, checked, disabled = false, onSelect, className = '', children}: ChoiceCardProps) {
    return (
        <label
            className={`group relative block rounded-2xl border border-line bg-white/[0.02] p-5 transition-colors duration-300
                has-[:checked]:border-dawn has-[:checked]:bg-dawn/[0.06]
                has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-dawn
                ${disabled ? 'cursor-not-allowed opacity-45' : 'cursor-pointer hover:border-line-strong'} ${className}`}
        >
            <input
                type="radio"
                name={name}
                value={value}
                checked={checked}
                disabled={disabled}
                onChange={onSelect}
                className="sr-only"
            />

            {children}

            {/* Selection mark, top right. Purely visual — the radio already carries the state. */}
            <span
                aria-hidden="true"
                className="absolute top-5 right-5 grid size-5 place-items-center rounded-full border border-line-strong transition-colors duration-300 group-has-[:checked]:border-dawn group-has-[:checked]:bg-dawn"
            >
                <span className="size-2 rounded-full bg-void opacity-0 transition-opacity duration-300 group-has-[:checked]:opacity-100"/>
            </span>
        </label>
    );
}
