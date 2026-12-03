import React from "react";
import {motion} from "motion/react";
import {EASE_OUT_EXPO} from "./Global_var.ts";

interface RevealProps {
    children: React.ReactNode;
    /** Seconds. Use small steps (0.08–0.12) to stagger siblings. */
    delay?: number;
    /** Distance in px the element travels up while fading in. */
    offset?: number;
    className?: string;
    as?: 'div' | 'li' | 'section';
}

/**
 * Fades its children up the first time they scroll into view. The one entrance animation of
 * the site, so every section moves the same way.
 */
export default function Reveal({children, delay = 0, offset = 28, className, as = 'div'}: RevealProps) {
    const Component = motion[as];

    return (
        <Component
            className={className}
            initial={{opacity: 0, y: offset}}
            whileInView={{opacity: 1, y: 0}}
            // once: never replays on scroll-up; the negative margin waits until the element is properly on screen.
            viewport={{once: true, margin: '0px 0px -12% 0px'}}
            transition={{duration: 0.9, delay, ease: EASE_OUT_EXPO}}
        >
            {children}
        </Component>
    );
}
