import {useCallback, useEffect, useRef} from "react";
import {motion, MotionValue, useMotionValueEvent, useTransform} from "motion/react";
import {
    EARTH,
    INBOUND_PATH,
    LAUNCH_SITE,
    ORBIT_RADIUS,
    OUTBOUND_PATH,
    SPLASHDOWN_SITE,
    STATION,
    VIEWBOX_SIZE,
} from "./journeyGeometry.ts";

interface JourneyDiagramProps {
    /** Progress of the whole journey, 0–1. */
    progress: MotionValue<number>;
    /** [start, end] of the outbound leg (launch → docking) within `progress`. */
    outboundRange: [number, number];
    /** [start, end] of the inbound leg (undocking → splashdown) within `progress`. */
    inboundRange: [number, number];
    /** True while the capsule is docked — the station pulses. */
    docked: boolean;
    className?: string;
}

const TRACK_CLASS = 'fill-none stroke-line-strong';
const SITE_LABEL_CLASS = 'fill-dim text-[11px] tracking-[0.18em] uppercase';

/**
 * Side view of the mission: the Earth, the station's orbit and the capsule's trajectory.
 * Both legs are single SVG paths — drawing them is animating `pathLength`, and the capsule's
 * position is read back from the same path, so the dot can never leave the line.
 */
export default function JourneyDiagram({progress, outboundRange, inboundRange, docked, className = ''}: JourneyDiagramProps) {
    const outboundRef = useRef<SVGPathElement>(null);
    const inboundRef = useRef<SVGPathElement>(null);
    const capsuleRef = useRef<SVGGElement>(null);

    const outbound = useTransform(progress, outboundRange, [0, 1]);
    const inbound = useTransform(progress, inboundRange, [0, 1]);

    // Written straight to the DOM: this runs on every scroll frame, and a React re-render
    // per frame for one `transform` attribute would be wasted work.
    const placeCapsule = useCallback((value: number) => {
        const returning = value >= inboundRange[0];
        const path = returning ? inboundRef.current : outboundRef.current;
        if (!path || !capsuleRef.current) return;

        const legProgress = returning ? inbound.get() : outbound.get();
        const point = path.getPointAtLength(legProgress * path.getTotalLength());

        capsuleRef.current.setAttribute('transform', `translate(${point.x} ${point.y})`);
    }, [inbound, outbound, inboundRange]);

    useMotionValueEvent(progress, 'change', placeCapsule);

    // 'change' does not fire for the initial value — place the capsule once on mount.
    useEffect(() => {
        placeCapsule(progress.get());
    }, [placeCapsule, progress]);

    return (
        <svg
            viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
            role="img"
            aria-label="Diagram of the mission: launch from Earth, orbit, docking with the station and return"
            className={className}
        >
            <defs>
                <radialGradient id="journey-earth" cx="34%" cy="28%" r="80%">
                    <stop offset="0%" stopColor="#2a5ea8"/>
                    <stop offset="45%" stopColor="#0f2a55"/>
                    <stop offset="100%" stopColor="#060c1a"/>
                </radialGradient>
                <radialGradient id="journey-glow">
                    <stop offset="72%" stopColor="#74a9ff" stopOpacity="0"/>
                    <stop offset="86%" stopColor="#74a9ff" stopOpacity="0.28"/>
                    <stop offset="100%" stopColor="#74a9ff" stopOpacity="0"/>
                </radialGradient>
            </defs>

            {/* Orbit of the station */}
            <circle cx={EARTH.cx} cy={EARTH.cy} r={ORBIT_RADIUS} className={TRACK_CLASS} strokeDasharray="2 7"/>

            {/* Earth: atmosphere halo, body, and a faint graticule to make it read as a globe */}
            <circle cx={EARTH.cx} cy={EARTH.cy} r={EARTH.radius * 1.3} fill="url(#journey-glow)"/>
            <circle cx={EARTH.cx} cy={EARTH.cy} r={EARTH.radius} fill="url(#journey-earth)"/>
            <g className="fill-none stroke-white/10">
                <ellipse cx={EARTH.cx} cy={EARTH.cy} rx={EARTH.radius} ry={EARTH.radius * 0.34}/>
                <ellipse cx={EARTH.cx} cy={EARTH.cy} rx={EARTH.radius} ry={EARTH.radius * 0.72}/>
                <ellipse cx={EARTH.cx} cy={EARTH.cy} rx={EARTH.radius * 0.34} ry={EARTH.radius}/>
                <ellipse cx={EARTH.cx} cy={EARTH.cy} rx={EARTH.radius * 0.72} ry={EARTH.radius}/>
            </g>
            <circle cx={EARTH.cx} cy={EARTH.cy} r={EARTH.radius} className="fill-none stroke-atmos/60"/>

            {/* Trajectory: the faint full route, and the part already flown drawn over it */}
            <path d={OUTBOUND_PATH} className={TRACK_CLASS}/>
            <path d={INBOUND_PATH} className={TRACK_CLASS}/>
            <motion.path
                ref={outboundRef}
                d={OUTBOUND_PATH}
                style={{pathLength: outbound}}
                className="fill-none stroke-starlight"
                strokeWidth={1.5}
                strokeLinecap="round"
            />
            <motion.path
                ref={inboundRef}
                d={INBOUND_PATH}
                style={{pathLength: inbound}}
                className="fill-none stroke-dawn"
                strokeWidth={1.5}
                strokeLinecap="round"
            />

            {/* Launch and splashdown sites */}
            <circle cx={LAUNCH_SITE.x} cy={LAUNCH_SITE.y} r={3} className="fill-starlight"/>
            <text x={LAUNCH_SITE.x - 14} y={LAUNCH_SITE.y + 30} textAnchor="end" className={SITE_LABEL_CLASS}>Launch</text>
            <circle cx={SPLASHDOWN_SITE.x} cy={SPLASHDOWN_SITE.y} r={3} className="fill-dawn"/>
            <text x={SPLASHDOWN_SITE.x + 14} y={SPLASHDOWN_SITE.y + 44} textAnchor="start" className={SITE_LABEL_CLASS}>Splashdown</text>

            {/* Station */}
            <g transform={`translate(${STATION.x} ${STATION.y})`}>
                {docked && (
                    <motion.circle
                        r={10}
                        className="fill-none stroke-dawn"
                        initial={{scale: 1, opacity: 0.8}}
                        animate={{scale: 3.2, opacity: 0}}
                        transition={{duration: 2.4, repeat: Infinity, ease: 'easeOut'}}
                    />
                )}
                <g transform="rotate(50)" className="stroke-starlight" strokeWidth={1.5}>
                    <rect x={-5} y={-5} width={10} height={10} rx={2} className="fill-void"/>
                    <path d="M-18 0h13M5 0h13M-18 -5v10M-12 -5v10M12 -5v10M18 -5v10" className="fill-none"/>
                </g>
                <text x={22} y={-14} textAnchor="start" className={SITE_LABEL_CLASS}>Veyra One</text>
            </g>

            {/* Capsule */}
            <g ref={capsuleRef}>
                <circle r={11} className="fill-starlight/15"/>
                <circle r={4} className="fill-starlight"/>
            </g>
        </svg>
    );
}
