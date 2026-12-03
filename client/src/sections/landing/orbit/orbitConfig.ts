// Everything tunable about the 3D scene in one place. Lengths are in scene units where the
// Earth's radius is 1.

export const EARTH_TEXTURES = {
    day: '/textures/earth-day.webp',
    night: '/textures/earth-night.webp',
} as const;

export const SCENE = {
    cameraDistance: 5,
    cameraFov: 34,
    // Cap the pixel ratio: a 3× phone screen would shade nine times the pixels for no visible gain.
    maxDpr: 1.75,
    earthSegments: 96,
    // Earth's axial tilt, in radians (23.4°).
    axialTilt: 0.41,
    // Radians per second of idle spin.
    autoRotateSpeed: 0.06,
    atmosphereScale: 1.14,
} as const;

export const STATION_ORBIT = {
    // The real 420 km would be 1.066 — indistinguishable from the surface at this size, so the
    // orbit is drawn higher than life. The inclination is the real one.
    radius: 1.32,
    inclination: (51.6 * Math.PI) / 180,
    // Radians per second; one lap in about 40 seconds.
    angularSpeed: 0.16,
} as const;

export const DRAG = {
    // Radians of rotation per pixel dragged.
    sensitivity: 0.006,
    // How far the globe may be tipped up or down, in radians.
    maxPitch: 0.6,
    // Radians per arrow-key press.
    keyStep: 0.18,
    // Fraction of the remaining distance covered each frame at 60 fps — the "weight" of the globe.
    damping: 0.09,
} as const;

export type LightPreset = 'day' | 'sunrise' | 'night';

export interface ILightPresetOption {
    value: LightPreset;
    label: string;
    /** Direction towards the sun, in world space (the camera looks down −Z from +Z). */
    sunDirection: [number, number, number];
}

export const LIGHT_PRESETS: ILightPresetOption[] = [
    {value: 'day', label: 'Day', sunDirection: [0.55, 0.35, 1]},
    {value: 'sunrise', label: 'Sunrise', sunDirection: [1, 0.22, 0.4]},
    {value: 'night', label: 'Night', sunDirection: [-0.45, 0.25, -1]},
];

export const DEFAULT_LIGHT_PRESET: LightPreset = 'sunrise';
