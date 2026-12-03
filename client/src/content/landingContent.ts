import {ViewArtVariant} from "./cabinContent.ts";

export const SECTION_ID = {
    top: 'top',
    journey: 'journey',
    orbit: 'orbit',
    station: 'station',
    tiers: 'missions',
    faq: 'faq',
} as const;

export interface INavLink {
    label: string;
    sectionId: string;
}

export const NAV_LINKS: INavLink[] = [
    {label: 'Journey', sectionId: SECTION_ID.journey},
    {label: 'Orbit', sectionId: SECTION_ID.orbit},
    {label: 'Station', sectionId: SECTION_ID.station},
    {label: 'Missions', sectionId: SECTION_ID.tiers},
    {label: 'FAQ', sectionId: SECTION_ID.faq},
];

export interface IStat {
    value: string;
    label: string;
}

export const HERO = {
    eyebrow: 'First flights · 2031',
    titleLines: ['A week above', 'the world.'],
    lead: 'Seven nights aboard Veyra One, a private station 420 kilometres over the Earth. Twenty-eight guests. Sixteen sunrises a day.',
    primaryCta: 'Reserve a seat',
    secondaryCta: 'See the journey',
};

export const HERO_STATS: IStat[] = [
    {value: '420 km', label: 'Above the Earth'},
    {value: '16', label: 'Sunrises a day'},
    {value: '7', label: 'Nights in orbit'},
    {value: '28', label: 'Guests per mission'},
];

export interface IJourneyChapter {
    id: string;
    label: string;
    clock: string;
    title: string;
    body: string;
    /** Scroll progress (0–1) at which this chapter begins. */
    from: number;
}

// `from` values are the storyboard of the pinned section; Journey.tsx derives every
// animation range from them, so re-timing a chapter is a one-number change here.
export const JOURNEY_CHAPTERS: IJourneyChapter[] = [
    {
        id: 'launch',
        label: 'Launch',
        clock: 'T+ 00:00:00',
        title: 'Eight and a half minutes to space',
        body: 'You leave from the Atlantic coast at dawn. Three g presses you gently into the seat, the sky turns from blue to indigo to black — and then the engines stop, and nothing weighs anything at all.',
        from: 0,
    },
    {
        id: 'orbit',
        label: 'Orbit',
        clock: 'T+ 00:08:42',
        title: 'Chasing the station',
        body: 'For six hours the capsule climbs, lap by lap, towards Veyra One. Unstrap, drift to the window, and watch whole continents slide past in the time it takes to drink a coffee.',
        from: 0.27,
    },
    {
        id: 'station',
        label: 'Station',
        clock: 'T+ 06:10:00',
        title: 'Seven nights at 420 kilometres',
        body: 'The hatch opens onto warm light and a crew who know your name. A sunrise every ninety-two minutes, dinner under the cupola, and a kind of silence that does not exist on the ground.',
        from: 0.5,
    },
    {
        id: 'return',
        label: 'Return',
        clock: 'T+ 7 days',
        title: 'Home, by the scenic route',
        body: 'Undock at orbital dusk. The capsule draws a line of fire across the upper atmosphere, parachutes bloom over the Pacific, and a recovery ship is waiting with fresh towels and solid ground.',
        from: 0.72,
    },
];

export const JOURNEY = {
    eyebrow: 'The journey',
    title: 'Four chapters, one orbit at a time',
    telemetry: {altitude: 'Altitude', velocity: 'Velocity'},
    // Keyframes shared by both readouts: launch, orbit insertion, docking, undocking, splashdown.
    keyframes: [0, 0.27, 0.5, 0.72, 0.98],
    altitudeKm: [0, 200, 420, 420, 0],
    velocityKmh: [0, 27_000, 27_600, 27_600, 0],
};

export const ORBIT = {
    eyebrow: 'Your address in orbit',
    title: 'One lap of the planet every ninety-two minutes',
    lead: 'Veyra One circles the Earth at 51.6°, passing over nine-tenths of everyone alive. Turn the globe — this is the view the station never runs out of.',
    hint: 'Drag to rotate',
    keyboardHint: 'Interactive globe. Use the arrow keys to rotate it.',
    loading: 'Preparing the view…',
    fallback: 'The interactive globe needs WebGL, which this browser has turned off.',
    lightLabel: 'Light',
};

export const ORBIT_FACTS: IStat[] = [
    {value: '420 km', label: 'Altitude'},
    {value: '7.66 km/s', label: 'Orbital speed'},
    {value: '92 min', label: 'Per orbit'},
    {value: '51.6°', label: 'Inclination'},
];

export interface IViewItem {
    variant: ViewArtVariant;
    title: string;
    caption: string;
}

export const STATION = {
    eyebrow: 'The station',
    title: 'Built for the view, furnished for the stay',
    lead: 'Veyra One has twelve cabins, one long observation lounge and a glass cupola at its crown. No bunks, no straps on the walls — just quiet rooms with the best window in the solar system.',
    cabinsTitle: 'Cabins',
    viewsTitle: 'The view changes every ninety-two minutes',
    viewsLead: 'There is no bad window and no repeat performance. A few things our test crews stopped mid-sentence for.',
    experiencesTitle: 'Days in orbit',
};

export const VIEWS: IViewItem[] = [
    {variant: 'sunrise', title: 'Orbital sunrise', caption: 'Sixteen a day — the first one still stops the room.'},
    {variant: 'aurora', title: 'Aurora from above', caption: 'Green curtains moving over the pole, seen from the far side.'},
    {variant: 'cities', title: 'Cities at night', caption: 'Coastlines drawn in gold, from Lisbon to Tokyo.'},
    {variant: 'noon', title: 'Ocean noon', caption: 'Cloud spirals over a blue with no name on Earth.'},
];

export interface IExperience {
    title: string;
    body: string;
}

export const EXPERIENCES: IExperience[] = [
    {title: 'Dinner under the cupola', body: 'A seven-course menu designed for weightlessness, served as the terminator line crosses the table.'},
    {title: 'Tethered spacewalk', body: 'Forty minutes outside with a veteran astronaut and nothing between you and the planet but a visor.'},
    {title: 'Weightless spa', body: 'Float therapy without the water. Warm air, low light and a view of the Pacific.'},
    {title: 'Earth, explained', body: 'Evening sessions with our resident scientist — storms, deserts and reefs, narrated live from above.'},
    {title: 'Sleep among stars', body: 'Dim the cabin, open the shutter and drift off over the night side of the world.'},
    {title: 'Your orbit, on film', body: 'A filmmaker on board captures the week, so you can leave the camera in the drawer.'},
];

export const TIERS = {
    eyebrow: 'Missions',
    title: 'Three ways to spend the week',
    lead: 'Every mission is seven nights and includes training, launch and return. Choose the cabin; the planet comes standard.',
    pricePrefix: 'from',
    priceNote: 'per guest',
    featuredLabel: 'Most reserved',
    cta: 'Reserve',
    footnote: 'A reservation holds your cabin without payment. Our concierge confirms every detail in person.',
};

export interface IFaqItem {
    question: string;
    answer: string;
}

export const FAQ = {
    eyebrow: 'Questions',
    title: 'Before you pack',
};

export const FAQ_ITEMS: IFaqItem[] = [
    {
        question: 'Do I need to be an astronaut — or an athlete?',
        answer: 'No. Guests complete twelve weeks of part-time training and a medical review with our flight physicians. If you can comfortably take a long-haul flight and climb a few flights of stairs, you are very likely fit to fly.',
    },
    {
        question: 'What does a reservation commit me to?',
        answer: 'Nothing yet. A reservation holds your cabin on the mission you chose. A concierge then contacts you within two working days to walk through medical screening, training dates and the contract — payment only follows a signed agreement.',
    },
    {
        question: 'How safe is the flight?',
        answer: 'The launch vehicle and capsule are crew-rated, with a launch escape system active from the pad to orbit. Two professional astronauts fly on every mission, and a return capsule stays docked to the station for the whole stay.',
    },
    {
        question: 'What is daily life like in weightlessness?',
        answer: 'Easier than you would think after the first day. Cabins have sleeping pods, a private bathroom designed for microgravity and real food from a real kitchen. Most guests say the hardest part is leaving the window.',
    },
    {
        question: 'Can I talk to people on the ground?',
        answer: 'Yes. The station has continuous broadband — video calls, messages and, if you insist, email. Many guests schedule one call a day and leave the rest of the week unplugged.',
    },
    {
        question: 'What if my mission is delayed?',
        answer: 'Spaceflight follows weather and physics, not calendars. If a launch window moves, your reservation moves with it; if the new dates do not suit you, you can transfer to any later mission at no cost.',
    },
];

export const CLOSING = {
    eyebrow: 'Twenty-eight seats per mission',
    title: 'The world looks different from here.',
    cta: 'Reserve a seat',
};

export const FOOTER = {
    tagline: 'Week-long stays in low Earth orbit. First flights 2031.',
    disclaimer: 'Veyra Orbital is a fictional company. This is a concept website.',
    contactTitle: 'Concierge',
    contactEmail: 'concierge@veyra-orbital.example',
    exploreTitle: 'Explore',
    copyright: '© 2026 Veyra Orbital',
};
