import Button from "../../components/Button.tsx";
import {ROUTES} from "../../components/Global_var.ts";

// Placeholder — replaced section by section in the landing steps.
export default function Landing() {
    return (
        <main className="container-page grid min-h-dvh place-items-center">
            <div className="text-center">
                <p className="eyebrow text-dawn">Veyra Orbital · First flights 2031</p>
                <h1 className="mt-6 text-5xl md:text-7xl">A week above the world</h1>
                <p className="mx-auto mt-6 max-w-md text-mist">
                    Seven nights on a private station in low Earth orbit.
                </p>
                <Button to={ROUTES.reserve} size="lg" className="mt-10">Reserve a seat</Button>
            </div>
        </main>
    );
}
