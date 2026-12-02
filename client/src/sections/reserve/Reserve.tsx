import Button from "../../components/Button.tsx";
import {ROUTES} from "../../components/Global_var.ts";

// Placeholder — the multi-step reservation flow is built in its own step.
export default function Reserve() {
    return (
        <main className="container-page grid min-h-dvh place-items-center">
            <div className="text-center">
                <p className="eyebrow text-dawn">Reservation</p>
                <h1 className="mt-6 text-4xl md:text-6xl">Reserve a seat</h1>
                <Button to={ROUTES.home} variant="secondary" className="mt-10">Back to the station</Button>
            </div>
        </main>
    );
}
