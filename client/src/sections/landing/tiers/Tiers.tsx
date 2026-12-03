import TierCard from "./TierCard.tsx";
import Reveal from "../../../components/Reveal.tsx";
import SectionHeading from "../../../components/SectionHeading.tsx";
import {CABIN_CONTENT, CABIN_ORDER} from "../../../content/cabinContent.ts";
import {SECTION_ID, TIERS} from "../../../content/landingContent.ts";

export default function Tiers() {
    return (
        <section id={SECTION_ID.tiers} aria-labelledby="tiers-title" className="scroll-mt-20 border-t border-line py-24 lg:py-36">
            <div className="container-page">
                <SectionHeading
                    eyebrow={TIERS.eyebrow}
                    title={TIERS.title}
                    lead={TIERS.lead}
                    titleId="tiers-title"
                    align="center"
                />

                <ul className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-3 lg:gap-5">
                    {CABIN_ORDER.map((code, index) => (
                        <TierCard key={code} cabin={CABIN_CONTENT[code]} index={index}/>
                    ))}
                </ul>

                <Reveal>
                    <p className="mx-auto mt-12 max-w-xl text-center text-sm text-dim lg:mt-16">{TIERS.footnote}</p>
                </Reveal>
            </div>
        </section>
    );
}
