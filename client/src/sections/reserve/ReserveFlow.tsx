import React, {useEffect, useRef, useState} from "react";
import {AnimatePresence, motion} from "motion/react";
import Button from "../../components/Button.tsx";
import Icon from "../../components/Icon.tsx";
import ReserveStepper from "./ReserveStepper.tsx";
import ReservationSummary from "./ReservationSummary.tsx";
import ReservationSuccess from "./ReservationSuccess.tsx";
import MissionStep from "./steps/MissionStep.tsx";
import CabinStep from "./steps/CabinStep.tsx";
import GuestStep from "./steps/GuestStep.tsx";
import ConfirmStep from "./steps/ConfirmStep.tsx";
import {EASE_OUT_EXPO} from "../../components/Global_var.ts";
import {IReservationStep, RESERVATION_STEPS, RESERVE} from "../../content/reserveContent.ts";
import {IReservationForm, useReservationForm} from "../../hooks/useReservationForm.ts";
import {CabinCode, IMission} from "../../types";

interface ReserveFlowProps {
    missions: IMission[];
    preselectedCabin: CabinCode | null;
    onAvailabilityStale: () => void;
}

/** The body of the current step. All data and handlers come from the form hook. */
function StepContent({form, missions}: { form: IReservationForm; missions: IMission[] }) {
    const {values, errors, selectedMission, selectedCabin} = form;

    switch (form.step) {
        case 'mission':
            return (
                <MissionStep
                    missions={missions}
                    selectedMissionId={values.mission_id}
                    error={errors.mission_id}
                    onSelect={(missionId) => form.updateValues({mission_id: missionId})}
                />
            );

        case 'cabin':
            return (
                <CabinStep
                    cabins={selectedMission?.cabins ?? []}
                    selectedCabin={selectedCabin}
                    guests={values.guests}
                    errors={{cabin: errors.cabin_id, guests: errors.guests}}
                    onSelectCabin={(cabinId) => form.updateValues({cabin_id: cabinId})}
                    onChangeGuests={(guests) => form.updateValues({guests})}
                />
            );

        case 'guest':
            return <GuestStep values={values} errors={errors} onChange={form.updateValues}/>;

        case 'confirm':
            // Unreachable without both — `next()` validates the earlier steps — but the types
            // cannot know that, and a restored draft is not to be trusted.
            if (!selectedMission || !selectedCabin) return null;

            return (
                <ConfirmStep
                    values={values}
                    mission={selectedMission}
                    cabin={selectedCabin}
                    consentError={errors.consent}
                    submitError={form.submitError}
                    onChangeConsent={(consent) => form.updateValues({consent})}
                    onEdit={form.goToStep}
                />
            );
    }
}

interface StepPanelProps {
    step: IReservationStep;
    /** False only for the step the page opened on — focus must not jump there on load. */
    focusOnMount: boolean;
    children: React.ReactNode;
}

/**
 * Heading, lead and body of one step. Mounted once per step, *after* the previous step has
 * animated out — so focusing here targets the heading that stays, not the one being removed.
 */
function StepPanel({step, focusOnMount, children}: StepPanelProps) {
    const headingRef = useRef<HTMLHeadingElement>(null);

    // Keyboard and screen-reader users continue from the top of the new content instead of
    // from a button that no longer exists.
    useEffect(() => {
        if (!focusOnMount) return;

        headingRef.current?.focus({preventScroll: true});
        window.scrollTo({top: 0, behavior: 'smooth'});
        // Mount-only by design: the panel is re-created for every step.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <>
            <h1 ref={headingRef} tabIndex={-1} className="mt-10 text-[clamp(2rem,4.6vw,3.5rem)] outline-none">
                {step.title}
            </h1>
            <p className="mt-4 max-w-xl text-mist">{step.lead}</p>

            <div className="mt-10">{children}</div>
        </>
    );
}

export default function ReserveFlow({missions, preselectedCabin, onAvailabilityStale}: ReserveFlowProps) {
    const form = useReservationForm({missions, preselectedCabin, onAvailabilityStale});
    const {stepIndex} = form;

    // Becomes true on the first step change and stays true: from then on every new panel takes focus.
    const [initialStepIndex] = useState(stepIndex);
    const [hasNavigated, setHasNavigated] = useState(false);
    if (!hasNavigated && stepIndex !== initialStepIndex) setHasNavigated(true);

    const formRef = useRef<HTMLFormElement>(null);

    // A rejected attempt moves focus to the first field that needs attention — otherwise a
    // keyboard user is left on the button with the errors somewhere above. When the rejection
    // also changes the step, the new panel takes focus itself and this finds nothing to do.
    useEffect(() => {
        if (form.failedAttempts === 0) return;

        const invalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
        const target = invalid ?? formRef.current?.querySelector<HTMLElement>('input:checked, input:not(:disabled)');
        target?.focus();
    }, [form.failedAttempts]);

    if (form.confirmation) {
        return <ReservationSuccess confirmation={form.confirmation}/>;
    }

    const step = RESERVATION_STEPS[stepIndex];
    const isLastStep = stepIndex === RESERVATION_STEPS.length - 1;

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        // Enter in any field and the primary button do the same thing: advance, or submit at the end.
        if (isLastStep) {
            void form.submit();
        } else {
            form.next();
        }
    };

    return (
        <div className="grid items-start gap-x-16 gap-y-12 lg:grid-cols-[1fr_22rem]">
            {/* noValidate: the browser's bubbles are replaced by our own inline messages. */}
            <form ref={formRef} onSubmit={handleSubmit} noValidate aria-busy={form.submitting}>
                <p className="eyebrow text-dawn">{RESERVE.eyebrow}</p>

                <div className="mt-6">
                    <ReserveStepper steps={RESERVATION_STEPS} currentIndex={stepIndex} onStepSelect={form.goToStep}/>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={step.id}
                        initial={{opacity: 0, y: 20}}
                        animate={{opacity: 1, y: 0}}
                        exit={{opacity: 0, y: -12}}
                        transition={{duration: 0.45, ease: EASE_OUT_EXPO}}
                    >
                        <StepPanel step={step} focusOnMount={hasNavigated}>
                            <StepContent form={form} missions={missions}/>
                        </StepPanel>
                    </motion.div>
                </AnimatePresence>

                <div className="mt-12 flex flex-col-reverse gap-3 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
                    {stepIndex > 0 ? (
                        <Button variant="ghost" onClick={form.back} disabled={form.submitting} className="sm:-ml-6">
                            <Icon name="arrowLeft" size={18}/>
                            {RESERVE.back}
                        </Button>
                    ) : <span/>}

                    <Button type="submit" size="lg" loading={form.submitting} className="w-full sm:w-auto">
                        {isLastStep ? (form.submitting ? RESERVE.submitting : RESERVE.submit) : RESERVE.next}
                        {!form.submitting && <Icon name="arrowRight" size={18}/>}
                    </Button>
                </div>
            </form>

            <ReservationSummary
                mission={form.selectedMission}
                cabin={form.selectedCabin}
                guests={form.values.guests}
                className="lg:sticky lg:top-28"
            />
        </div>
    );
}
