import {useRef, useState} from "react";
import {AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform} from "motion/react";
import JourneyDiagram from "./JourneyDiagram.tsx";
import {EASE_OUT_EXPO} from "../../../components/Global_var.ts";
import {JOURNEY, JOURNEY_CHAPTERS} from "../../../content/landingContent.ts";

// Chapter boundaries drive everything: the outbound leg ends where "station" begins, the
// inbound leg starts where "return" begins. A small inset keeps the very first and last
// pixels of scroll still, so the animation does not start mid-gesture.
const [, , STATION_CHAPTER, RETURN_CHAPTER] = JOURNEY_CHAPTERS;
const OUTBOUND_RANGE: [number, number] = [0.03, STATION_CHAPTER.from];
const INBOUND_RANGE: [number, number] = [RETURN_CHAPTER.from, 0.97];

const formatNumber = (value: number) => Math.round(value).toLocaleString('en-US');

/** Index of the chapter that `progress` falls into. */
const getChapterIndex = (progress: number): number => {
    for (let index = JOURNEY_CHAPTERS.length - 1; index > 0; index--) {
        if (progress >= JOURNEY_CHAPTERS[index].from) return index;
    }
    return 0;
};

/**
 * Scroll-driven version: the section is four viewports tall and its content is pinned, so
 * scrolling moves the mission forward instead of the page.
 */
export default function JourneyScroll() {
    const trackRef = useRef<HTMLDivElement>(null);
    const [chapterIndex, setChapterIndex] = useState(0);

    const {scrollYProgress} = useScroll({target: trackRef, offset: ['start start', 'end end']});

    // React state changes only when a chapter boundary is crossed — four times per pass.
    useMotionValueEvent(scrollYProgress, 'change', (progress) => {
        setChapterIndex(getChapterIndex(progress));
    });

    const altitude = useTransform(useTransform(scrollYProgress, JOURNEY.keyframes, JOURNEY.altitudeKm), formatNumber);
    const velocity = useTransform(useTransform(scrollYProgress, JOURNEY.keyframes, JOURNEY.velocityKmh), formatNumber);

    const chapter = JOURNEY_CHAPTERS[chapterIndex];

    return (
        // aria-hidden: the pinned stage shows one chapter at a time, which a screen reader
        // cannot scroll through. Journey.tsx renders the full text for assistive tech.
        <div ref={trackRef} aria-hidden="true" className="relative h-[400svh]">
            <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-20">
                <div className="container-page grid min-h-0 flex-1 items-center gap-x-16 lg:grid-cols-[1fr_1.1fr]">
                    <JourneyDiagram
                        progress={scrollYProgress}
                        outboundRange={OUTBOUND_RANGE}
                        inboundRange={INBOUND_RANGE}
                        docked={chapter.id === STATION_CHAPTER.id}
                        className="mx-auto h-[31svh] w-auto max-w-full lg:order-2 lg:h-auto lg:max-h-[72svh] lg:w-full"
                    />

                    <div className="lg:order-1">
                        <p className="eyebrow text-dawn">
                            {JOURNEY.eyebrow}
                            <span className="ml-4 text-dim">
                                {String(chapterIndex + 1).padStart(2, '0')} / {String(JOURNEY_CHAPTERS.length).padStart(2, '0')}
                            </span>
                        </p>

                        {/* Fixed min-height: chapters differ in length, and the block must not jump as they swap. */}
                        <div className="mt-4 min-h-[13.5rem] sm:min-h-[17rem] lg:mt-5 lg:min-h-[21rem]">
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div
                                    key={chapter.id}
                                    initial={{opacity: 0, y: 24}}
                                    animate={{opacity: 1, y: 0}}
                                    exit={{opacity: 0, y: -16}}
                                    transition={{duration: 0.5, ease: EASE_OUT_EXPO}}
                                >
                                    <p className="font-mono text-xs tracking-widest text-dim">{chapter.clock}</p>
                                    <p className="mt-3 font-display text-[clamp(1.75rem,4.4vw,3.5rem)] leading-[1.05] font-light tracking-tight text-balance">
                                        {chapter.title}
                                    </p>
                                    <p className="mt-4 max-w-lg text-[0.95rem] text-mist lg:mt-5 lg:text-lg">{chapter.body}</p>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        <dl className="mt-3 grid max-w-md grid-cols-2 gap-6 border-t border-line pt-4 lg:mt-4 lg:pt-5">
                            <div>
                                <dt className="eyebrow text-dim">{JOURNEY.telemetry.altitude}</dt>
                                <dd className="mt-1.5 font-display text-xl font-light tabular-nums lg:mt-2 lg:text-3xl">
                                    <motion.span>{altitude}</motion.span>
                                    <span className="ml-1.5 text-sm text-dim">km</span>
                                </dd>
                            </div>
                            <div>
                                <dt className="eyebrow text-dim">{JOURNEY.telemetry.velocity}</dt>
                                <dd className="mt-1.5 font-display text-xl font-light tabular-nums lg:mt-2 lg:text-3xl">
                                    <motion.span>{velocity}</motion.span>
                                    <span className="ml-1.5 text-sm text-dim">km/h</span>
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>

                {/* Chapter rail: where you are in the story, and how far the scroll still goes. */}
                <div className="container-page pt-4 pb-5 lg:pb-8">
                    <div className="relative h-px bg-line">
                        <motion.div
                            style={{scaleX: scrollYProgress}}
                            className="absolute inset-0 origin-left bg-starlight"
                        />
                    </div>
                    <ol className="mt-3 grid grid-cols-4">
                        {JOURNEY_CHAPTERS.map((item, index) => (
                            <li
                                key={item.id}
                                className={`eyebrow transition-colors duration-500 ${index === chapterIndex ? 'text-starlight' : 'text-dim'}`}
                            >
                                {item.label}
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </div>
    );
}
