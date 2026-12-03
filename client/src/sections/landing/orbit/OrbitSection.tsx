import {useState} from "react";
import OrbitStage from "./OrbitStage.tsx";
import Reveal from "../../../components/Reveal.tsx";
import SectionHeading from "../../../components/SectionHeading.tsx";
import SegmentedControl from "../../../components/SegmentedControl.tsx";
import Starfield from "../../../components/Starfield.tsx";
import {DEFAULT_LIGHT_PRESET, LIGHT_PRESETS, LightPreset} from "./orbitConfig.ts";
import {IStat, ORBIT, ORBIT_FACTS, SECTION_ID} from "../../../content/landingContent.ts";

function OrbitFact({fact}: { fact: IStat }) {
    return (
        <div className="border-t border-line pt-4">
            <dt className="eyebrow text-dim">{fact.label}</dt>
            <dd className="mt-2 font-display text-2xl font-light">{fact.value}</dd>
        </div>
    );
}

export default function OrbitSection() {
    const [light, setLight] = useState<LightPreset>(DEFAULT_LIGHT_PRESET);

    return (
        <section
            id={SECTION_ID.orbit}
            aria-labelledby="orbit-title"
            className="relative isolate scroll-mt-20 overflow-hidden py-24 lg:py-36"
        >
            <Starfield seed={21} density={0.8} className="absolute inset-0 -z-10"/>

            <div className="container-page grid items-center gap-x-12 gap-y-10 lg:grid-cols-[1fr_1.15fr]">
                <div>
                    <SectionHeading eyebrow={ORBIT.eyebrow} title={ORBIT.title} lead={ORBIT.lead} titleId="orbit-title"/>

                    <Reveal delay={0.2}>
                        <SegmentedControl
                            label={ORBIT.lightLabel}
                            options={LIGHT_PRESETS}
                            value={light}
                            onChange={setLight}
                            className="mt-10"
                        />
                    </Reveal>

                    <Reveal delay={0.28}>
                        <dl className="mt-10 grid max-w-md grid-cols-2 gap-x-8 gap-y-6">
                            {ORBIT_FACTS.map((fact) => <OrbitFact key={fact.label} fact={fact}/>)}
                        </dl>
                    </Reveal>
                </div>

                {/* Order-first on mobile: the globe is the point of the section, so it leads. */}
                <OrbitStage light={light} className="order-first mx-auto aspect-square w-full max-w-[44rem] lg:order-none"/>
            </div>
        </section>
    );
}
