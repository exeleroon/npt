import Button from "../components/Button.tsx";
import {ROUTES} from "../components/Global_var.ts";

export default function ErrorPage() {
    return (
        <main className="container-page grid min-h-dvh place-items-center">
            <div className="text-center">
                <p className="eyebrow text-dawn">404</p>
                <h1 className="mt-6 text-4xl md:text-6xl">This page drifted out of orbit</h1>
                <Button to={ROUTES.home} variant="secondary" className="mt-10">Return to the station</Button>
            </div>
        </main>
    );
}
