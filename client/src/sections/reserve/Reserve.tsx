import {useSearchParams} from "react-router-dom";
import Button from "../../components/Button.tsx";
import Header from "../../components/Header.tsx";
import Starfield from "../../components/Starfield.tsx";
import ReserveFlow from "./ReserveFlow.tsx";
import {ROUTES} from "../../components/Global_var.ts";
import {isCabinCode} from "../../content/cabinContent.ts";
import {RESERVE} from "../../content/reserveContent.ts";
import {useMissions} from "../../hooks/useMissions.ts";

const SKELETON_CARDS = 4;

function MissionsLoading() {
    return (
        <div role="status" aria-live="polite" className="max-w-3xl">
            <p className="eyebrow text-dawn">{RESERVE.eyebrow}</p>
            <p className="mt-6 text-mist">{RESERVE.loading}</p>

            {/* Placeholders in the shape of the mission cards, so the layout does not jump when data arrives. */}
            <div aria-hidden="true" className="mt-10 grid gap-4 sm:grid-cols-2">
                {Array.from({length: SKELETON_CARDS}, (_, index) => (
                    <div key={index} className="h-40 animate-pulse rounded-2xl border border-line bg-white/[0.03]"/>
                ))}
            </div>
        </div>
    );
}

interface MissionsMessageProps {
    title: string;
    body: string;
    /** Present for a recoverable error; absent when there is simply nothing to book. */
    onRetry?: () => void;
}

function MissionsMessage({title, body, onRetry}: MissionsMessageProps) {
    return (
        <div role={onRetry ? 'alert' : 'status'} className="max-w-xl">
            <p className="eyebrow text-dawn">{RESERVE.eyebrow}</p>
            <h1 className="mt-6 text-[clamp(2rem,4.6vw,3.5rem)]">{title}</h1>
            <p className="mt-5 text-mist">{body}</p>

            <div className="mt-8 flex flex-wrap gap-3">
                {onRetry && <Button onClick={onRetry}>{RESERVE.retry}</Button>}
                <Button to={ROUTES.home} variant="secondary">{RESERVE.success.home}</Button>
            </div>
        </div>
    );
}

export default function Reserve() {
    const [searchParams] = useSearchParams();
    const {state, reload, refresh} = useMissions();

    // Untrusted input: only a known cabin code is accepted from the URL.
    const cabinParam = searchParams.get('cabin');
    const preselectedCabin = isCabinCode(cabinParam) ? cabinParam : null;

    return (
        <>
            <Header variant="minimal"/>

            <main className="relative isolate min-h-dvh">
                <Starfield seed={11} density={0.5} className="fixed inset-0 -z-10"/>

                <div className="container-page pt-32 pb-24 lg:pt-40">
                    {state.status === 'loading' && <MissionsLoading/>}

                    {state.status === 'error' && (
                        <MissionsMessage title={RESERVE.loadErrorTitle} body={state.message} onRetry={reload}/>
                    )}

                    {state.status === 'success' && state.data.length === 0 && (
                        <MissionsMessage title={RESERVE.emptyTitle} body={RESERVE.emptyBody}/>
                    )}

                    {state.status === 'success' && state.data.length > 0 && (
                        <ReserveFlow missions={state.data} preselectedCabin={preselectedCabin} onAvailabilityStale={refresh}/>
                    )}
                </div>
            </main>
        </>
    );
}
