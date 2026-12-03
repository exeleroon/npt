import React from "react";
import {Link} from "react-router-dom";

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    /** Renders a router link styled as a button instead of a <button>. */
    to?: string;
    /** Shows a spinner, blocks clicks and announces the busy state to assistive tech. */
    loading?: boolean;
    children: React.ReactNode;
}

const BASE_CLASS = 'relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide '
    + 'whitespace-nowrap select-none transition-[background-color,border-color,color,transform,opacity] duration-300 ease-out-expo '
    + 'active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50';

const VARIANT_CLASS: Record<ButtonVariant, string> = {
    primary: 'bg-starlight text-void hover:bg-white',
    secondary: 'border border-line-strong text-starlight hover:border-starlight/60 hover:bg-white/5',
    ghost: 'text-mist hover:text-starlight',
};

// min-h keeps the touch target at 44px+ on mobile.
const SIZE_CLASS: Record<ButtonSize, string> = {
    md: 'min-h-11 px-6 text-sm',
    lg: 'min-h-13 px-8 text-base',
};

export default function Button({
    variant = 'primary',
    size = 'md',
    to,
    loading = false,
    className = '',
    type = 'button',
    disabled,
    children,
    ...props
}: ButtonProps) {
    const classes = `${BASE_CLASS} ${VARIANT_CLASS[variant]} ${SIZE_CLASS[size]} ${className}`;

    if (to) {
        return <Link to={to} className={classes} aria-label={props['aria-label']}>{children}</Link>;
    }

    return (
        <button type={type} className={classes} disabled={disabled || loading} aria-busy={loading || undefined} {...props}>
            {loading && (
                <span
                    aria-hidden="true"
                    className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
                />
            )}
            {children}
        </button>
    );
}
