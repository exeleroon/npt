import {useMotionValue} from "motion/react";
import JourneyDiagram from "./JourneyDiagram.tsx";
import {IJourneyChapter, JOURNEY_CHAPTERS} from "../../../content/landingContent.ts";

// With progress pinned at 1 and both legs mapped to finish at 1, the whole route is drawn.
const FULL_RANGE: [number, number] = [0, 1];

function JourneyChapterCard({chapter, index}: { chapter: IJourneyChapter; index: number }) {
    return (
        <li className="border-t border-line pt-6">
            <p className="eyebrow text-dim">
                {String(index + 1).padStart(2, '0')} · {chapter.label}
            </p>
            <h3 className="mt-4 text-2xl md:text-3xl">{chapter.title}</h3>
            <p className="mt-4 text-mist">{chapter.body}</p>
        </li>
    );
}

/**
 * The journey without scroll-driven motion: the complete diagram and all four chapters laid
 * out as ordinary content. Shown when the visitor asks for reduced motion.
 */
export default function JourneyStatic() {
    const completed = useMotionValue(1);

    return (
        <div className="container-page grid items-start gap-12 pb-24 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:pb-32">
            <JourneyDiagram
                progress={completed}
                outboundRange={FULL_RANGE}
                inboundRange={FULL_RANGE}
                docked={false}
                className="mx-auto w-full max-w-xl lg:sticky lg:top-28"
            />

            <ol className="grid gap-10">
                {JOURNEY_CHAPTERS.map((chapter, index) => (
                    <JourneyChapterCard key={chapter.id} chapter={chapter} index={index}/>
                ))}
            </ol>
        </div>
    );
}
