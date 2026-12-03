import {useEffect} from "react";

/** Stops the page behind an overlay from scrolling while `locked` is true. */
export function useBodyScrollLock(locked: boolean): void {
    useEffect(() => {
        if (!locked) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        // Restore whatever was there before, not a hardcoded value — another overlay may own it.
        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [locked]);
}
