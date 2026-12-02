import {Link} from "react-router-dom";

// Placeholder — the multi-step reservation flow is built in its own step.
export default function Reserve() {
    return (
        <main className="grid min-h-dvh place-items-center bg-neutral-950 text-neutral-100">
            <div className="text-center">
                <h1 className="text-3xl font-light">Reserve a seat</h1>
                <Link to="/" className="mt-8 inline-block underline underline-offset-4">Back to the station</Link>
            </div>
        </main>
    );
}
