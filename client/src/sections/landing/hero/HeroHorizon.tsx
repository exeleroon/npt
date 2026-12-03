import {motion, MotionValue} from "motion/react";
import {EASE_OUT_EXPO} from "../../../components/Global_var.ts";

interface HeroHorizonProps {
    /** Scroll-linked vertical offset, so the planet sinks slower than the page scrolls. */
    parallaxY: MotionValue<number>;
}

/**
 * The limb of the Earth with the sun breaking over it — two gradient-filled elements, no
 * image and no WebGL, so the hero paints with the first CSS and costs nothing on mobile.
 */
export default function HeroHorizon({parallaxY}: HeroHorizonProps) {
    return (
        <motion.div
            aria-hidden="true"
            style={{y: parallaxY}}
            className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[46svh]"
        >
            {/* The planet rises into place… */}
            <motion.div
                className="absolute inset-0"
                initial={{y: 90, opacity: 0}}
                animate={{y: 0, opacity: 1}}
                transition={{duration: 2.4, ease: EASE_OUT_EXPO}}
            >
                <div className="horizon-planet absolute top-[38%] left-1/2 aspect-square w-[max(1500px,190vw)] -translate-x-1/2 rounded-full"/>
            </motion.div>

            {/* …then the sunrise blooms on its edge. */}
            <motion.div
                className="horizon-sun absolute top-[38%] left-1/2 h-64 w-[min(900px,120vw)] -translate-x-1/2 -translate-y-1/2 blur-xl"
                initial={{opacity: 0, scaleX: 0.3}}
                animate={{opacity: 1, scaleX: 1}}
                transition={{duration: 2.8, delay: 0.5, ease: EASE_OUT_EXPO}}
            />
        </motion.div>
    );
}
