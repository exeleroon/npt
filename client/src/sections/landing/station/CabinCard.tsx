import Reveal from "../../../components/Reveal.tsx";
import ViewArt from "../../../components/ViewArt.tsx";
import {ICabinContent} from "../../../content/cabinContent.ts";
import {CabinCode} from "../../../types";

interface CabinCardProps {
    cabin: ICabinContent;
    /** Position in the row — staggers the entrance. */
    index: number;
}

// Each cabin is recognisable by the shape of its window: porthole, panorama, cupola.
const WINDOW_SHAPE_CLASS: Record<CabinCode, string> = {
    horizon: 'aspect-square h-full rounded-full',
    meridian: 'aspect-[2.1/1] w-full max-w-[19rem] rounded-[2.5rem]',
    zenith: 'aspect-[1.5/1] h-full rounded-t-full rounded-b-2xl',
};

export default function CabinCard({cabin, index}: CabinCardProps) {
    const specs = [cabin.area, cabin.window, cabin.guests];

    return (
        <Reveal as="li" delay={index * 0.1} className="flex flex-col rounded-3xl border border-line bg-deep p-6 sm:p-8">
            <div className="grid h-44 place-items-center">
                {/* The frame: a bezel around the glass, like a real pressure window. */}
                <div className={`${WINDOW_SHAPE_CLASS[cabin.code]} bg-panel p-1.5 ring-1 ring-line-strong`}>
                    <ViewArt variant={cabin.view} className="size-full rounded-[inherit]"/>
                </div>
            </div>

            <h4 className="mt-8 font-display text-3xl font-light tracking-tight">{cabin.name}</h4>
            <p className="mt-2 text-sm text-dawn">{cabin.tagline}</p>
            <p className="mt-4 flex-1 text-mist">{cabin.description}</p>

            <ul className="mt-6 flex flex-wrap gap-2">
                {specs.map((spec) => (
                    <li key={spec} className="rounded-full border border-line px-3 py-1 text-xs text-mist">{spec}</li>
                ))}
            </ul>
        </Reveal>
    );
}
