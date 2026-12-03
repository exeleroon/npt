import {ViewArtVariant} from "../content/cabinContent.ts";

interface ViewArtProps {
    variant: ViewArtVariant;
    className?: string;
}

// Literal class names (not `view-${variant}`), so Tailwind's scanner and a text search both find them.
const VARIANT_CLASS: Record<ViewArtVariant, string> = {
    sunrise: 'view-sunrise',
    aurora: 'view-aurora',
    cities: 'view-cities',
    noon: 'view-noon',
};

/** A "window onto the planet" drawn entirely in CSS — see .view-art in globals.css. */
export default function ViewArt({variant, className = ''}: ViewArtProps) {
    return <div aria-hidden="true" className={`view-art ${VARIANT_CLASS[variant]} ${className}`}/>;
}
