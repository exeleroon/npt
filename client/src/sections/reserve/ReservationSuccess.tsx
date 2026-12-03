import {useEffect, useRef, useState} from "react";
import {motion} from "motion/react";
import Button from "../../components/Button.tsx";
import Icon from "../../components/Icon.tsx";
import {EASE_OUT_EXPO, ROUTES} from "../../components/Global_var.ts";
import {RESERVE} from "../../content/reserveContent.ts";
import {IReservationConfirmation} from "../../types";
import {formatDateRange} from "../../utils/formatDate.ts";

interface ReservationSuccessProps {
    confirmation: IReservationConfirmation;
}

const COPIED_RESET_MS = 2000;

export default function ReservationSuccess({confirmation}: ReservationSuccessProps) {
    const headingRef = useRef<HTMLHeadingElement>(null);
    const [copied, setCopied] = useState(false);

    // The form the guest was focused in is gone — move focus to the result so it is announced.
    useEffect(() => {
        headingRef.current?.focus();
    }, []);

    useEffect(() => {
        if (!copied) return;

        const timer = window.setTimeout(() => setCopied(false), COPIED_RESET_MS);
        return () => window.clearTimeout(timer);
    }, [copied]);

    const copyReference = async () => {
        try {
            await navigator.clipboard.writeText(confirmation.reference);
            setCopied(true);
        } catch (error) {
            // Clipboard access can be denied (permissions, insecure origin). The code stays
            // on screen and selectable, so there is nothing more to show than the log.
            console.warn('Could not copy the reference:', error);
        }
    };

    const {mission, cabin} = confirmation;

    return (
        <motion.div
            className="mx-auto max-w-2xl text-center"
            initial={{opacity: 0, y: 24}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 1, ease: EASE_OUT_EXPO}}
        >
            <motion.div
                className="mx-auto grid size-16 place-items-center rounded-full border border-dawn text-dawn"
                initial={{scale: 0.6, opacity: 0}}
                animate={{scale: 1, opacity: 1}}
                transition={{duration: 0.9, delay: 0.15, ease: EASE_OUT_EXPO}}
            >
                <Icon name="check" size={28}/>
            </motion.div>

            <p className="eyebrow mt-8 text-dawn">{RESERVE.success.eyebrow}</p>
            <h1 ref={headingRef} tabIndex={-1} className="mt-5 text-[clamp(2.25rem,6vw,4.5rem)] outline-none">
                {RESERVE.success.title(confirmation.first_name)}
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-lg text-mist">{RESERVE.success.body(confirmation.email)}</p>

            <div className="mt-10 rounded-3xl border border-line bg-deep p-6 sm:p-8">
                <p className="eyebrow text-dim">{RESERVE.success.reference}</p>
                <p className="mt-3 font-mono text-3xl tracking-[0.12em] text-starlight select-all sm:text-4xl">
                    {confirmation.reference}
                </p>
                <button
                    type="button"
                    onClick={copyReference}
                    className="mt-4 text-sm text-mist underline underline-offset-4 transition-colors duration-300 hover:text-starlight"
                >
                    {/* aria-live so "Copied" is announced, not just shown. */}
                    <span aria-live="polite">{copied ? RESERVE.success.copied : RESERVE.success.copy}</span>
                </button>

                <dl className="mt-8 grid gap-6 border-t border-line pt-6 text-left sm:grid-cols-3">
                    <div>
                        <dt className="eyebrow text-dim">{RESERVE.summary.mission}</dt>
                        <dd className="mt-2 text-sm">{mission.code} · {formatDateRange(mission.launch_date, mission.return_date)}</dd>
                    </div>
                    <div>
                        <dt className="eyebrow text-dim">{RESERVE.summary.cabin}</dt>
                        <dd className="mt-2 text-sm">{cabin.name}</dd>
                    </div>
                    <div>
                        <dt className="eyebrow text-dim">{RESERVE.summary.guests}</dt>
                        <dd className="mt-2 text-sm">{confirmation.guests}</dd>
                    </div>
                </dl>
            </div>

            <Button to={ROUTES.home} variant="secondary" size="lg" className="mt-10">{RESERVE.success.home}</Button>
        </motion.div>
    );
}
