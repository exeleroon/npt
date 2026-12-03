import Button from "../../../components/Button.tsx";
import Icon from "../../../components/Icon.tsx";
import Reveal from "../../../components/Reveal.tsx";
import {ROUTES} from "../../../components/Global_var.ts";
import {ICabinContent} from "../../../content/cabinContent.ts";
import {TIERS} from "../../../content/landingContent.ts";
import {formatCompactUsd} from "../../../utils/formatMoney.ts";

interface TierCardProps {
    cabin: ICabinContent;
    index: number;
}

export default function TierCard({cabin, index}: TierCardProps) {
    // The featured tier is taller than its neighbours on desktop, so it reads first.
    const surfaceClass = cabin.featured
        ? 'border-dawn/50 bg-panel lg:-my-4 lg:py-12'
        : 'border-line bg-deep';

    return (
        <Reveal
            as="li"
            delay={index * 0.1}
            className={`relative flex flex-col rounded-3xl border p-6 sm:p-8 ${surfaceClass}`}
        >
            {cabin.featured && (
                <p className="eyebrow absolute -top-3 left-6 rounded-full bg-dawn px-3 py-1.5 text-[0.65rem] text-void sm:left-8">
                    {TIERS.featuredLabel}
                </p>
            )}

            <h3 className="text-3xl">{cabin.name}</h3>
            <p className="mt-2 text-sm text-mist">{cabin.tagline}</p>

            <p className="mt-8 flex items-baseline gap-2">
                <span className="text-sm text-dim">{TIERS.pricePrefix}</span>
                <span className="font-display text-5xl font-light tracking-tight">{formatCompactUsd(cabin.priceFrom)}</span>
                <span className="text-sm text-dim">{TIERS.priceNote}</span>
            </p>

            <ul className="mt-8 flex-1 space-y-3 border-t border-line pt-8">
                {cabin.inclusions.map((inclusion) => (
                    <li key={inclusion} className="flex gap-3 text-sm text-mist">
                        <Icon name="check" size={18} className="mt-0.5 text-dawn"/>
                        {inclusion}
                    </li>
                ))}
            </ul>

            {/* The cabin travels in the URL, so the reservation flow opens with it preselected. */}
            <Button
                to={`${ROUTES.reserve}?cabin=${cabin.code}`}
                variant={cabin.featured ? 'primary' : 'secondary'}
                className="mt-10 w-full"
                aria-label={`${TIERS.cta} ${cabin.name}`}
            >
                {TIERS.cta}
                <Icon name="arrowRight" size={18}/>
            </Button>
        </Reveal>
    );
}
