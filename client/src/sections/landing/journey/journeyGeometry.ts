// Geometry of the journey diagram, in the units of its 600×600 SVG viewBox.
// Angles are measured clockwise from "3 o'clock", the way SVG's y-down axis sees them.

export const VIEWBOX_SIZE = 600;
export const EARTH = {cx: 300, cy: 330, radius: 110};
export const ORBIT_RADIUS = 200;

const toPoint = (radius: number, angleDeg: number) => {
    const angle = (angleDeg * Math.PI) / 180;

    return {
        x: +(EARTH.cx + radius * Math.cos(angle)).toFixed(1),
        y: +(EARTH.cy + radius * Math.sin(angle)).toFixed(1),
    };
};

export const LAUNCH_SITE = toPoint(EARTH.radius, 160);
export const SPLASHDOWN_SITE = toPoint(EARTH.radius, 70);
export const STATION = toPoint(ORBIT_RADIUS, 320);

const ORBIT_INSERTION = toPoint(ORBIT_RADIUS, 230);
const DEORBIT_BURN = toPoint(ORBIT_RADIUS, 10);

const arcTo = (point: { x: number; y: number }) => `A${ORBIT_RADIUS} ${ORBIT_RADIUS} 0 0 1 ${point.x} ${point.y}`;

// Launch → orbit insertion (a curve leaving the surface) → along the orbit to the station.
export const OUTBOUND_PATH = `M${LAUNCH_SITE.x} ${LAUNCH_SITE.y} C140 388 102 235 ${ORBIT_INSERTION.x} ${ORBIT_INSERTION.y} ${arcTo(STATION)}`;

// Station → along the orbit to the de-orbit burn → a curve down to splashdown.
export const INBOUND_PATH = `M${STATION.x} ${STATION.y} ${arcTo(DEORBIT_BURN)} C488 414 353 476 ${SPLASHDOWN_SITE.x} ${SPLASHDOWN_SITE.y}`;
