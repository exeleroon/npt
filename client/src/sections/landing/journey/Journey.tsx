import {useReducedMotion} from "motion/react";
import JourneyScroll from "./JourneyScroll.tsx";
import JourneyStatic from "./JourneyStatic.tsx";
import SectionHeading from "../../../components/SectionHeading.tsx";
import {JOURNEY, JOURNEY_CHAPTERS, SECTION_ID} from "../../../content/landingContent.ts";

export default function Journey() {
    // A pinned, scroll-scrubbed scene is exactly what "reduce motion" asks sites not to do,
    // so those visitors get the same story as plain, static content instead.
    const reducedMotion = useReducedMotion();

    return (
        <section id={SECTION_ID.journey} aria-labelledby="journey-title" className="relative scroll-mt-20">
            <div className="container-page pt-24 pb-12 lg:pt-36 lg:pb-16">
                <SectionHeading eyebrow={JOURNEY.eyebrow} title={JOURNEY.title} titleId="journey-title"/>
            </div>

            {reducedMotion ? <JourneyStatic/> : (
                <>
                    <JourneyScroll/>

                    {/* The animated stage is aria-hidden; this is the same story for screen readers. */}
                    <ol className="sr-only">
                        {JOURNEY_CHAPTERS.map((chapter) => (
                            <li key={chapter.id}>
                                <h3>{chapter.label}: {chapter.title}</h3>
                                <p>{chapter.body}</p>
                            </li>
                        ))}
                    </ol>
                </>
            )}
        </section>
    );
}
