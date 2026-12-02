import {Link} from "react-router-dom";

export default function ErrorPage() {
    return (
        <main className="grid min-h-dvh place-items-center bg-neutral-950 text-neutral-100">
            <div className="text-center">
                <p className="text-sm uppercase tracking-[0.3em] text-neutral-400">404</p>
                <h1 className="mt-4 text-3xl font-light">This page drifted out of orbit</h1>
                <Link to="/" className="mt-8 inline-block underline underline-offset-4">Return to the station</Link>
            </div>
        </main>
    );
}
