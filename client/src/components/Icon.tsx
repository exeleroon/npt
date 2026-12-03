import React from "react";

// One 24×24 stroke icon set. Adding an icon is one line here — no icon library in the bundle.
const ICON_PATHS = {
    arrowRight: 'M5 12h14M13 6l6 6-6 6',
    arrowLeft: 'M19 12H5M11 6l-6 6 6 6',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    plus: 'M12 5v14M5 12h14',
    minus: 'M5 12h14',
    menu: 'M4 8h16M4 16h16',
    close: 'M6 6l12 12M18 6L6 18',
    alert: 'M12 8v5M12 16.5v.5M10.3 3.9L2.6 17.5A2 2 0 004.3 20.5h15.4a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z',
} as const;

export type IconName = keyof typeof ICON_PATHS;

interface IconProps extends React.SVGAttributes<SVGSVGElement> {
    name: IconName;
    size?: number;
}

/** Decorative by default (aria-hidden). Give the parent control an accessible name instead. */
export default function Icon({name, size = 20, className = '', ...props}: IconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
            className={`shrink-0 ${className}`}
            {...props}
        >
            <path d={ICON_PATHS[name]}/>
        </svg>
    );
}
