import {CabinCode} from "../types";

export type ViewArtVariant = 'sunrise' | 'aurora' | 'cities' | 'noon';

export interface ICabinContent {
    code: CabinCode;
    name: string;
    /** Short line under the name on cards. */
    tagline: string;
    description: string;
    /** Price per guest for the seven-night stay, in US dollars. */
    priceFrom: number;
    area: string;
    window: string;
    guests: string;
    view: ViewArtVariant;
    /** What the tier includes — shown on the tier card. */
    inclusions: string[];
    featured?: boolean;
}

// Presentation of the three cabin types. Inventory facts (capacity, units left) come from the
// API; the two are joined by `code`, so this is a Record — one O(1) lookup, no array scans.
export const CABIN_CONTENT: Record<CabinCode, ICabinContent> = {
    horizon: {
        code: 'horizon',
        name: 'Horizon Cabin',
        tagline: 'A private porthole on the planet',
        description: 'A quiet, wood-lined cabin with a one-metre porthole beside the bed. Everything you need, nothing that floats away.',
        priceFrom: 2_400_000,
        area: '11 m²',
        window: '1 m porthole',
        guests: 'Up to 2 guests',
        view: 'sunrise',
        inclusions: [
            'Seven nights aboard Veyra One',
            'Twelve weeks of pre-flight training',
            'Tailored flight suit',
            'Shared observation lounge',
        ],
    },
    meridian: {
        code: 'meridian',
        name: 'Meridian Suite',
        tagline: 'Wall-to-wall Earth',
        description: 'A two-room suite with a three-metre panoramic window. Wake to a coastline, fall asleep over a thunderstorm.',
        priceFrom: 3_800_000,
        area: '24 m²',
        window: '3 m panorama',
        guests: 'Up to 2 guests',
        view: 'noon',
        inclusions: [
            'Everything in Horizon',
            'Private dining with the station chef',
            'One guided spacewalk simulation',
            'Dedicated mission concierge',
        ],
        featured: true,
    },
    zenith: {
        code: 'zenith',
        name: 'Zenith Residence',
        tagline: 'The cupola is yours',
        description: 'The only residence with its own glass cupola — a full hemisphere of sky and planet, shared with no one.',
        priceFrom: 6_500_000,
        area: '52 m²',
        window: 'Private cupola',
        guests: 'Up to 4 guests',
        view: 'aurora',
        inclusions: [
            'Everything in Meridian',
            'Private cupola and lounge',
            'Tethered spacewalk with a veteran astronaut',
            'Return aboard a dedicated capsule',
        ],
    },
};

// Display order, cheapest first. Kept explicit: object key order is not a contract.
export const CABIN_ORDER: CabinCode[] = ['horizon', 'meridian', 'zenith'];

export const isCabinCode = (value: string | null): value is CabinCode =>
    value !== null && Object.prototype.hasOwnProperty.call(CABIN_CONTENT, value);
