import Icon from "../../components/Icon.tsx";
import {IReservationStep} from "../../content/reserveContent.ts";

interface ReserveStepperProps {
    steps: IReservationStep[];
    currentIndex: number;
    /** Completed steps are buttons that jump back to them. */
    onStepSelect: (stepIndex: number) => void;
}

interface StepperItemProps {
    step: IReservationStep;
    index: number;
    currentIndex: number;
    onSelect: () => void;
}

function StepperItem({step, index, currentIndex, onSelect}: StepperItemProps) {
    const completed = index < currentIndex;
    const current = index === currentIndex;

    const markerClass = completed
        ? 'border-dawn bg-dawn text-void'
        : current ? 'border-starlight text-starlight' : 'border-line-strong text-dim';

    const content = (
        <>
            <span className={`grid size-7 shrink-0 place-items-center rounded-full border text-xs transition-colors duration-500 ${markerClass}`}>
                {completed ? <Icon name="check" size={14} strokeWidth={2.5}/> : index + 1}
            </span>
            {/* On phones only the current step is named; the others are numbered dots. */}
            <span className={`text-sm ${current ? 'text-starlight' : 'hidden text-mist sm:inline'}`}>{step.label}</span>
        </>
    );

    return (
        <li aria-current={current ? 'step' : undefined} className="flex items-center gap-3">
            {completed ? (
                <button
                    type="button"
                    onClick={onSelect}
                    aria-label={`Back to step ${index + 1}: ${step.label}`}
                    className="flex items-center gap-3 rounded-full"
                >
                    {content}
                </button>
            ) : (
                <span className="flex items-center gap-3">{content}</span>
            )}
        </li>
    );
}

export default function ReserveStepper({steps, currentIndex, onStepSelect}: ReserveStepperProps) {
    return (
        <nav aria-label="Reservation progress">
            <ol className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-x-7">
                {steps.map((step, index) => (
                    <StepperItem
                        key={step.id}
                        step={step}
                        index={index}
                        currentIndex={currentIndex}
                        onSelect={() => onStepSelect(index)}
                    />
                ))}
            </ol>
        </nav>
    );
}
