import ChoiceCard from "../../../components/ChoiceCard.tsx";
import QuantityStepper from "../../../components/QuantityStepper.tsx";
import ViewArt from "../../../components/ViewArt.tsx";
import {CABIN_CONTENT} from "../../../content/cabinContent.ts";
import {RESERVE} from "../../../content/reserveContent.ts";
import {TIERS} from "../../../content/landingContent.ts";
import {ICabinAvailability} from "../../../types";
import {formatCompactUsd} from "../../../utils/formatMoney.ts";

interface CabinStepProps {
    /** Cabins of the selected mission, with their availability. */
    cabins: ICabinAvailability[];
    selectedCabin: ICabinAvailability | null;
    guests: number;
    errors: { cabin?: string; guests?: string };
    onSelectCabin: (cabinId: number) => void;
    onChangeGuests: (guests: number) => void;
}

function CabinOption({cabin, checked, onSelect}: { cabin: ICabinAvailability; checked: boolean; onSelect: () => void }) {
    // Inventory comes from the API, presentation from the content file — joined by code.
    const content = CABIN_CONTENT[cabin.code];
    const soldOut = cabin.units_left <= 0;

    return (
        <ChoiceCard name="cabin" value={cabin.id} checked={checked} disabled={soldOut} onSelect={onSelect}>
            <div className="flex gap-5">
                <ViewArt variant={content.view} className="hidden size-20 shrink-0 rounded-full ring-1 ring-line-strong sm:block"/>

                <div className="min-w-0 flex-1 pr-8">
                    <p className="font-display text-2xl font-light tracking-tight">{cabin.name}</p>
                    <p className="mt-1 text-sm text-mist">{content.tagline}</p>

                    <p className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm">
                        <span className="text-starlight">
                            {TIERS.pricePrefix} {formatCompactUsd(content.priceFrom)} <span className="text-dim">{TIERS.priceNote}</span>
                        </span>
                        <span className="text-dim">{content.area} · {content.guests}</span>
                        <span className={soldOut ? 'text-dim' : 'text-dawn'}>
                            {soldOut ? RESERVE.soldOut : RESERVE.unitsLeft(cabin.units_left)}
                        </span>
                    </p>
                </div>
            </div>
        </ChoiceCard>
    );
}

export default function CabinStep({cabins, selectedCabin, guests, errors, onSelectCabin, onChangeGuests}: CabinStepProps) {
    return (
        <>
            <fieldset aria-describedby={errors.cabin ? 'cabin-error' : undefined}>
                <legend className="sr-only">Cabin</legend>

                <div className="grid gap-4">
                    {cabins.map((cabin) => (
                        <CabinOption
                            key={cabin.id}
                            cabin={cabin}
                            checked={cabin.id === selectedCabin?.id}
                            onSelect={() => onSelectCabin(cabin.id)}
                        />
                    ))}
                </div>

                {errors.cabin && <p id="cabin-error" role="alert" className="mt-4 text-sm text-alert">{errors.cabin}</p>}
            </fieldset>

            {/* The guest count depends on the cabin's capacity, so it only appears once a cabin is chosen. */}
            {selectedCabin && (
                <div className="mt-10 border-t border-line pt-8">
                    <QuantityStepper
                        label={RESERVE.guestsLabel}
                        value={guests}
                        min={1}
                        max={selectedCabin.capacity}
                        onChange={onChangeGuests}
                        helperText={RESERVE.guestsHelper(selectedCabin.capacity)}
                    />
                    {errors.guests && <p role="alert" className="mt-3 text-sm text-alert">{errors.guests}</p>}
                </div>
            )}
        </>
    );
}
