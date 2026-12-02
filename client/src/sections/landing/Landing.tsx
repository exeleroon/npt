import {Link} from "react-router-dom";

// Placeholder — replaced section by section in the landing steps.
export default function Landing() {
    return (
        <main className="grid min-h-dvh place-items-center bg-neutral-950 text-neutral-100">
            <div className="text-center">
                <p className="text-sm uppercase tracking-[0.3em] text-neutral-400">Veyra Orbital</p>
                <h1 className="mt-4 text-4xl font-light">A week above the world</h1>
                <Link to="/reserve" className="mt-8 inline-block underline underline-offset-4">Reserve a seat</Link>
            </div>
        </main>
    );
}
