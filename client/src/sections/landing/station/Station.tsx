import CabinCard from "./CabinCard.tsx";
import Reveal from "../../../components/Reveal.tsx";
import SectionHeading from "../../../components/SectionHeading.tsx";
import ViewArt from "../../../components/ViewArt.tsx";
import {CABIN_CONTENT, CABIN_ORDER} from "../../../content/cabinContent.ts";
import {EXPERIENCES, IExperience, IViewItem, SECTION_ID, STATION, VIEWS} from "../../../content/landingContent.ts";

const SUBHEADING_CLASS = 'text-[clamp(1.75rem,3.4vw,2.75rem)]';

function ViewCard({view, index}: { view: IViewItem; index: number }) {
    return (
        <Reveal as="li" delay={index * 0.08}>
            <ViewArt variant={view.variant} className="aspect-[3/4] rounded-2xl ring-1 ring-line"/>
            <h4 className="mt-4 text-base font-medium">{view.title}</h4>
            <p className="mt-1 text-sm text-mist">{view.caption}</p>
        </Reveal>
    );
}

function ExperienceItem({experience, index}: { experience: IExperience; index: number }) {
    return (
        <Reveal as="li" delay={(index % 2) * 0.08} className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-line py-7">
            <span className="pt-2 font-mono text-xs text-dim" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <div>
                <h4 className="font-display text-2xl font-light tracking-tight">{experience.title}</h4>
                <p className="mt-2 text-mist">{experience.body}</p>
            </div>
        </Reveal>
    );
}

export default function Station() {
    return (
        <section id={SECTION_ID.station} aria-labelledby="station-title" className="scroll-mt-20 border-t border-line py-24 lg:py-36">
            <div className="container-page">
                <SectionHeading eyebrow={STATION.eyebrow} title={STATION.title} lead={STATION.lead} titleId="station-title"/>

                {/* Cabins */}
                <h3 className="sr-only">{STATION.cabinsTitle}</h3>
                <ul className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-3">
                    {CABIN_ORDER.map((code, index) => (
                        <CabinCard key={code} cabin={CABIN_CONTENT[code]} index={index}/>
                    ))}
                </ul>

                {/* Views */}
                <div className="mt-24 grid gap-x-16 gap-y-10 lg:mt-36 lg:grid-cols-[1fr_2fr]">
                    <Reveal>
                        <h3 className={SUBHEADING_CLASS}>{STATION.viewsTitle}</h3>
                        <p className="mt-5 text-mist">{STATION.viewsLead}</p>
                    </Reveal>
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4">
                        {VIEWS.map((view, index) => <ViewCard key={view.variant} view={view} index={index}/>)}
                    </ul>
                </div>

                {/* Experiences */}
                <div className="mt-24 grid gap-x-16 gap-y-8 lg:mt-36 lg:grid-cols-[1fr_2fr]">
                    <Reveal>
                        <h3 className={SUBHEADING_CLASS}>{STATION.experiencesTitle}</h3>
                    </Reveal>
                    <ul className="grid gap-x-12 sm:grid-cols-2">
                        {EXPERIENCES.map((experience, index) => (
                            <ExperienceItem key={experience.title} experience={experience} index={index}/>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
