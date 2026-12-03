import ChoiceCard from "../../../components/ChoiceCard.tsx";
import {RESERVE} from "../../../content/reserveContent.ts";
import {IMission} from "../../../types";
import {formatLongDate, formatMonth} from "../../../utils/formatDate.ts";

interface MissionStepProps {
    missions: IMission[];
    selectedMissionId: number | null;
    error?: string;
    onSelect: (missionId: number) => void;
}

const countCabinsLeft = (mission: IMission): number =>
    mission.cabins.reduce((total, cabin) => total + cabin.units_left, 0);

function MissionOption({mission, checked, onSelect}: { mission: IMission; checked: boolean; onSelect: () => void }) {
    const cabinsLeft = countCabinsLeft(mission);
    const soldOut = cabinsLeft === 0;

    return (
        <ChoiceCard name="mission" value={mission.id} checked={checked} disabled={soldOut} onSelect={onSelect}>
            <p className="eyebrow text-dim">{mission.code} · {formatMonth(mission.launch_date)}</p>
            <p className="mt-3 pr-8 font-display text-2xl font-light tracking-tight">{formatLongDate(mission.launch_date)}</p>
            <p className="mt-1 text-sm text-mist">{RESERVE.returns} {formatLongDate(mission.return_date)}</p>
            <p className={`mt-4 text-sm ${soldOut ? 'text-dim' : 'text-dawn'}`}>
                {soldOut ? RESERVE.soldOut : RESERVE.cabinsLeft(cabinsLeft)}
            </p>
        </ChoiceCard>
    );
}

export default function MissionStep({missions, selectedMissionId, error, onSelect}: MissionStepProps) {
    return (
        <fieldset aria-describedby={error ? 'mission-error' : undefined}>
            <legend className="sr-only">Mission date</legend>

            <div className="grid gap-4 sm:grid-cols-2">
                {missions.map((mission) => (
                    <MissionOption
                        key={mission.id}
                        mission={mission}
                        checked={mission.id === selectedMissionId}
                        onSelect={() => onSelect(mission.id)}
                    />
                ))}
            </div>

            {error && <p id="mission-error" role="alert" className="mt-4 text-sm text-alert">{error}</p>}
        </fieldset>
    );
}
