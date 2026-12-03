import {useRef} from "react";
import {motion, useScroll, useTransform} from "motion/react";
import Button from "../../../components/Button.tsx";
import Icon from "../../../components/Icon.tsx";
import Starfield from "../../../components/Starfield.tsx";
import HeroHorizon from "./HeroHorizon.tsx";
import {EASE_OUT_EXPO, ROUTES} from "../../../components/Global_var.ts";
import {HERO, HERO_STATS, IStat, SECTION_ID} from "../../../content/landingContent.ts";

// Entrance choreography, in seconds: headline first, then the supporting copy, then the facts.
const TITLE_DELAY = 0.25;
const TITLE_LINE_STAGGER = 0.12;
const COPY_DELAY = 0.75;
const STATS_DELAY = 1.1;

function HeroStat({stat}: { stat: IStat }) {
    return (
        <div className="py-5 sm:py-6">
            <dt className="eyebrow text-dim">{stat.label}</dt>
            <dd className="mt-2 font-display text-2xl font-light text-starlight sm:text-3xl">{stat.value}</dd>
        </div>
    );
}

export default function Hero() {
    const sectionRef = useRef<HTMLElement>(null);

    // 0 when the hero fills the viewport, 1 when it has scrolled fully out.
    const {scrollYProgress} = useScroll({target: sectionRef, offset: ['start start', 'end start']});

    const contentY = useTransform(scrollYProgress, [0, 1], [0, -80]);
    const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
    const horizonY = useTransform(scrollYProgress, [0, 1], [0, 120]);

    return (
        <section
            ref={sectionRef}
            id={SECTION_ID.top}
            aria-labelledby="hero-title"
            className="relative isolate flex min-h-svh flex-col overflow-hidden"
        >
            <Starfield className="absolute inset-0 -z-20"/>
            <HeroHorizon parallaxY={horizonY}/>

            <motion.div
                style={{y: contentY, opacity: contentOpacity}}
                className="container-page flex flex-1 flex-col items-center justify-center pt-24 pb-[27svh] text-center"
            >
                <motion.p
                    className="eyebrow text-dawn"
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    transition={{duration: 1.2, delay: 0.1}}
                >
                    {HERO.eyebrow}
                </motion.p>

                <h1 id="hero-title" className="mt-6 text-[clamp(3.25rem,9vw,8.5rem)] leading-[0.95]">
                    {HERO.titleLines.map((line, index) => (
                        // Each line slides up from behind its own clipping box.
                        <span key={line} className="block overflow-hidden pb-[0.12em]">
                            <motion.span
                                className="block"
                                initial={{y: '110%'}}
                                animate={{y: 0}}
                                transition={{
                                    duration: 1.3,
                                    delay: TITLE_DELAY + index * TITLE_LINE_STAGGER,
                                    ease: EASE_OUT_EXPO,
                                }}
                            >
                                {line}
                            </motion.span>
                        </span>
                    ))}
                </h1>

                <motion.div
                    initial={{opacity: 0, y: 20}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 1.1, delay: COPY_DELAY, ease: EASE_OUT_EXPO}}
                >
                    <p className="mx-auto mt-8 max-w-xl text-lg text-mist">{HERO.lead}</p>

                    <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <Button to={ROUTES.reserve} size="lg" className="w-full sm:w-auto">
                            {HERO.primaryCta}
                            <Icon name="arrowRight" size={18}/>
                        </Button>
                        <a
                            href={`#${SECTION_ID.journey}`}
                            className="inline-flex min-h-13 items-center px-6 text-base text-mist transition-colors duration-300 hover:text-starlight"
                        >
                            {HERO.secondaryCta}
                        </a>
                    </div>
                </motion.div>
            </motion.div>

            <motion.div
                className="absolute inset-x-0 bottom-0"
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                transition={{duration: 1.4, delay: STATS_DELAY}}
            >
                <dl className="container-page grid grid-cols-2 gap-x-6 border-t border-line sm:grid-cols-4">
                    {HERO_STATS.map((stat) => <HeroStat key={stat.label} stat={stat}/>)}
                </dl>
            </motion.div>
        </section>
    );
}
