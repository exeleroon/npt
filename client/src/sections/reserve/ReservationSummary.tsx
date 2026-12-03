import ViewArt from "../../components/ViewArt.tsx";
import {CABIN_CONTENT} from "../../content/cabinContent.ts";
import {RESERVE} from "../../content/reserveContent.ts";
import {ICabinAvailability, IMission} from "../../types";
import {formatDateRange} from "../../utils/formatDate.ts";
import {formatCompactUsd} from "../../utils/formatMoney.ts";

interface ReservationSummaryProps {
    mission: IMission | null;
    cabin: ICabinAvailability | null;
    guests: number;
    className?: string;
}

function SummaryRow({label, value}: { label: string; value: string | null }) {
    return (
        <div className="flex items-baseline justify-between gap-4 border-t border-line py-3.5">
            <dt className="eyebrow text-dim">{label}</dt>
            <dd className={`text-right text-sm ${value ? 'text-starlight' : 'text-dim'}`}>{value ?? RESERVE.summary.empty}</dd>
        </div>
    );
}

/** Running summary beside the form: fills in as the guest answers, so nothing is a surprise at the end. */
export default function ReservationSummary({mission, cabin, guests, className = ''}: ReservationSummaryProps) {
    const content = cabin ? CABIN_CONTENT[cabin.code] : null;

    return (
        <aside aria-label={RESERVE.summary.title} className={`rounded-3xl border border-line bg-deep p-6 ${className}`}>
            <ViewArt variant={content?.view ?? 'sunrise'} className="aspect-[2/1] rounded-2xl ring-1 ring-line"/>

            <h2 className="mt-6 font-sans text-base font-medium tracking-normal">{RESERVE.summary.title}</h2>

            <dl className="mt-4">
                <SummaryRow label={RESERVE.summary.mission} value={mission?.code ?? null}/>
                <SummaryRow
                    label={RESERVE.summary.dates}
                    value={mission ? formatDateRange(mission.launch_date, mission.return_date) : null}
                />
                <SummaryRow label={RESERVE.summary.cabin} value={cabin?.name ?? null}/>
                <SummaryRow label={RESERVE.summary.guests} value={cabin ? String(guests) : null}/>
            </dl>

            {content && (
                <div className="border-t border-line pt-5">
                    <p className="flex items-baseline justify-between gap-4">
                        <span className="eyebrow text-dim">{RESERVE.summary.estimate}</span>
                        <span className="font-display text-3xl font-light">{formatCompactUsd(content.priceFrom * guests)}</span>
                    </p>
                    <p className="mt-3 text-xs text-dim">{RESERVE.summary.estimateNote}</p>
                </div>
            )}
        </aside>
    );
}
