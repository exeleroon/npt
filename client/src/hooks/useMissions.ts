import {useCallback, useEffect, useState} from "react";
import MissionService from "../services/MissionService.ts";
import {ApiRequestError} from "../api/ApiRequestError.ts";
import {IMission, RequestState} from "../types";

interface UseMissionsResult {
    state: RequestState<IMission[]>;
    /** Loads the list again from scratch, showing the loading state — the "Try again" button. */
    reload: () => void;
    /**
     * Re-fetches in the background and swaps the data in when it arrives. Used when availability
     * is known to be stale: the form on screen must not be replaced by a loading state.
     */
    refresh: () => void;
}

/** Upcoming missions with cabin availability, plus the loading / error state of the request. */
export function useMissions(): UseMissionsResult {
    const [state, setState] = useState<RequestState<IMission[]>>({status: 'loading'});
    // Bumping this re-runs the effect; the effect itself stays the single place that fetches.
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        MissionService.fetchUpcoming(controller.signal)
            .then((missions) => setState({status: 'success', data: missions}))
            .catch((error: unknown) => {
                // Aborted by the cleanup below (unmount, or React's dev double-mount) — not a failure.
                if (controller.signal.aborted) return;

                // A failed background refresh keeps the list already on screen; only a first
                // load or an explicit retry has nothing better to show than the error.
                setState((current) => current.status === 'success'
                    ? current
                    : {status: 'error', message: ApiRequestError.from(error).message});
            });

        return () => controller.abort();
    }, [attempt]);

    const reload = useCallback(() => {
        setState({status: 'loading'});
        setAttempt((current) => current + 1);
    }, []);

    const refresh = useCallback(() => {
        setAttempt((current) => current + 1);
    }, []);

    return {state, reload, refresh};
}
