import Checkbox from "../../../components/Checkbox.tsx";
import Icon from "../../../components/Icon.tsx";
import {RESERVE} from "../../../content/reserveContent.ts";
import {ICabinAvailability, IMission, IReservationFormValues} from "../../../types";
import {formatDateRange} from "../../../utils/formatDate.ts";

interface ConfirmStepProps {
    values: IReservationFormValues;
    mission: IMission;
    cabin: ICabinAvailability;
    consentError?: string;
    /** A failure of the request itself (network, rate limit, server) — shown above the consent. */
    submitError: string | null;
    onChangeConsent: (consent: boolean) => void;
    /** Opens an earlier step by index so the guest can change an answer. */
    onEdit: (stepIndex: number) => void;
}

interface IReviewRow {
    label: string;
    value: string;
    /** Index of the step where this answer was given. */
    stepIndex: number;
}

function ReviewRow({row, onEdit}: { row: IReviewRow; onEdit: (stepIndex: number) => void }) {
    return (
        <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 border-t border-line py-4 sm:grid-cols-[9rem_1fr_auto]">
            <dt className="eyebrow col-span-2 text-dim sm:col-span-1">{row.label}</dt>
            <dd className="mt-1 break-words text-starlight sm:mt-0">{row.value}</dd>
            <dd>
                <button
                    type="button"
                    onClick={() => onEdit(row.stepIndex)}
                    aria-label={`${RESERVE.edit} ${row.label.toLowerCase()}`}
                    className="text-sm text-mist underline underline-offset-4 transition-colors duration-300 hover:text-starlight"
                >
                    {RESERVE.edit}
                </button>
            </dd>
        </div>
    );
}

export default function ConfirmStep({values, mission, cabin, consentError, submitError, onChangeConsent, onEdit}: ConfirmStepProps) {
    const rows: IReviewRow[] = [
        {label: RESERVE.summary.mission, value: `${mission.code} · ${formatDateRange(mission.launch_date, mission.return_date)}`, stepIndex: 0},
        {label: RESERVE.summary.cabin, value: `${cabin.name} · ${values.guests} ${values.guests === 1 ? 'guest' : 'guests'}`, stepIndex: 1},
        {label: RESERVE.summary.guest, value: `${values.first_name} ${values.last_name}`.trim(), stepIndex: 2},
        {label: RESERVE.summary.contact, value: `${values.email} · ${values.phone}`, stepIndex: 2},
    ];

    if (values.notes.trim()) {
        rows.push({label: RESERVE.summary.notes, value: values.notes.trim(), stepIndex: 2});
    }

    return (
        <>
            <dl className="border-b border-line">
                {rows.map((row) => <ReviewRow key={row.label} row={row} onEdit={onEdit}/>)}
            </dl>

            {submitError && (
                <div role="alert" className="mt-8 flex gap-3 rounded-2xl border border-alert/40 bg-alert/[0.06] p-4 text-sm text-alert">
                    <Icon name="alert" size={20}/>
                    <p>{submitError}</p>
                </div>
            )}

            <Checkbox
                label={RESERVE.fields.consent}
                checked={values.consent}
                onChange={(event) => onChangeConsent(event.target.checked)}
                error={consentError}
                containerClassName="mt-8"
            />
        </>
    );
}
