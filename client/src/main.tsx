import React from "react";
import {createRoot} from "react-dom/client";
import {MotionConfig} from "motion/react";
// Fonts are bundled with the app instead of loaded from a font CDN: no extra DNS/TLS
// round-trip before text can render, and no third-party request for the visitor.
import "@fontsource-variable/fraunces";
import "@fontsource-variable/geist";
import "./styles/globals.css";
import App from "./App";

const container = document.getElementById("app");
if (!container) {
    throw new Error("Root container element with id 'app' not found");
}

createRoot(container).render(
    <React.StrictMode>
        {/* reducedMotion="user": with the OS "reduce motion" setting on, every motion component
            drops transform/layout animations and keeps only opacity — in one place, for the whole app. */}
        <MotionConfig reducedMotion="user">
            <App/>
        </MotionConfig>
    </React.StrictMode>
);
