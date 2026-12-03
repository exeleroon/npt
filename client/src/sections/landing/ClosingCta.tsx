import Button from "../../components/Button.tsx";
import Icon from "../../components/Icon.tsx";
import Reveal from "../../components/Reveal.tsx";
import Starfield from "../../components/Starfield.tsx";
import {ROUTES} from "../../components/Global_var.ts";
import {CLOSING} from "../../content/landingContent.ts";

export default function ClosingCta() {
    return (
        <section aria-labelledby="closing-title" className="container-page pb-24 lg:pb-36">
            <div className="relative isolate overflow-hidden rounded-[2rem] border border-line px-6 pt-20 pb-52 text-center sm:pt-28 sm:pb-64 lg:rounded-[3rem]">
                <Starfield seed={42} className="absolute inset-0 -z-20"/>

                {/* The same horizon as the hero — the page ends where it began. */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-44 sm:h-56">
                    <div className="horizon-planet absolute top-1/3 left-1/2 aspect-square w-[max(1100px,170%)] -translate-x-1/2 rounded-full"/>
                    <div className="horizon-sun absolute top-1/3 left-1/2 h-40 w-[min(640px,110%)] -translate-x-1/2 -translate-y-1/2 blur-xl"/>
                </div>

                <Reveal>
                    <p className="eyebrow text-dawn">{CLOSING.eyebrow}</p>
                </Reveal>
                <Reveal delay={0.08}>
                    <h2 id="closing-title" className="mx-auto mt-6 max-w-4xl text-[clamp(2.5rem,7vw,6rem)]">{CLOSING.title}</h2>
                </Reveal>
                <Reveal delay={0.16}>
                    <Button to={ROUTES.reserve} size="lg" className="mt-10">
                        {CLOSING.cta}
                        <Icon name="arrowRight" size={18}/>
                    </Button>
                </Reveal>
            </div>
        </section>
    );
}
