import $api from "../api/$api";

export default class HealthService {
    /**
     * Wakes the backend up ahead of time. Called from the landing page so that by the time
     * the guest opens the reservation form the instance is already running.
     * Fire-and-forget: a failure here must never surface to the visitor.
     */
    static warmUp(): void {
        $api.get('/health').catch(() => {
            // Intentionally ignored — the reservation flow has its own error state and retry.
        });
    }
}
