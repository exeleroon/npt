import {Link} from "react-router-dom";
import {ROUTES} from "./Global_var.ts";

interface LogoProps {
    className?: string;
}

export default function Logo({className = ''}: LogoProps) {
    return (
        <Link to={ROUTES.home} aria-label="Veyra Orbital — home" className={`inline-flex items-center gap-3 ${className}`}>
            {/* A planet and the tilted orbit of the station around it. */}
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
                <circle cx="13" cy="13" r="4.5" fill="currentColor"/>
                <ellipse cx="13" cy="13" rx="11.5" ry="5" transform="rotate(-28 13 13)" stroke="currentColor" strokeWidth="1"/>
                <circle cx="22.6" cy="7.1" r="1.4" className="fill-dawn"/>
            </svg>
            <span className="text-sm font-medium tracking-[0.32em]">VEYRA</span>
        </Link>
    );
}
