import {useEffect, useRef} from "react";

interface StarfieldProps {
    /** Stars per 10 000 CSS px². */
    density?: number;
    /** Same seed → same sky, so the stars do not jump around on resize or re-mount. */
    seed?: number;
    className?: string;
}

// mulberry32 — a tiny deterministic PRNG. Math.random() would redraw a different sky every time.
const createRandom = (seed: number) => () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const MAX_DPR = 2;

const drawStars = (canvas: HTMLCanvasElement, density: number, seed: number) => {
    const context = canvas.getContext('2d');
    if (!context) return;

    const {width, height} = canvas.getBoundingClientRect();
    if (width === 0 || height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.scale(dpr, dpr);
    context.clearRect(0, 0, width, height);

    const random = createRandom(seed);
    const count = Math.round((width * height) / 10_000 * density);

    for (let i = 0; i < count; i++) {
        const x = random() * width;
        const y = random() * height;
        // Squaring skews the distribution: many faint specks, very few bright stars.
        const magnitude = random() ** 2;
        const radius = 0.3 + magnitude * 1.1;
        const warm = random() > 0.85;

        context.beginPath();
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fillStyle = warm
            ? `rgba(233, 192, 138, ${0.25 + magnitude * 0.6})`
            : `rgba(244, 240, 232, ${0.2 + magnitude * 0.7})`;
        context.fill();
    }
};

/**
 * A static star field drawn once on a canvas — a few hundred dots cost nothing after the
 * first paint, unlike the same number of DOM nodes or an animated background.
 */
export default function Starfield({density = 1.1, seed = 7, className = ''}: StarfieldProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        drawStars(canvas, density, seed);

        // Redraw when the element is resized (rotation, window resize), not on every scroll.
        const observer = new ResizeObserver(() => drawStars(canvas, density, seed));
        observer.observe(canvas);

        return () => observer.disconnect();
    }, [density, seed]);

    return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none size-full ${className}`}/>;
}
