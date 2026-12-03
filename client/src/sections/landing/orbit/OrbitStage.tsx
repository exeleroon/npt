import React, {lazy, Suspense, useCallback, useMemo, useRef, useState} from "react";
import {useInView, useReducedMotion} from "motion/react";
import ErrorBoundary from "../../../components/ErrorBoundary.tsx";
import {GlobeRotation} from "./GlobeRotation.ts";
import {DRAG, LightPreset} from "./orbitConfig.ts";
import {isWebGLAvailable} from "../../../utils/isWebGLAvailable.ts";
import {ORBIT} from "../../../content/landingContent.ts";

// three.js is by far the heaviest dependency of the site. It lives in its own chunk and is
// requested only when this stage is about to scroll into view.
const OrbitScene = lazy(() => import("./OrbitScene.tsx"));

interface OrbitStageProps {
    light: LightPreset;
    className?: string;
}

const ARROW_KEY_ROTATION: Record<string, { spin?: number; tilt?: number }> = {
    ArrowLeft: {spin: -DRAG.keyStep},
    ArrowRight: {spin: DRAG.keyStep},
    ArrowUp: {tilt: -DRAG.keyStep},
    ArrowDown: {tilt: DRAG.keyStep},
};

/**
 * The interactive globe: owns pointer and keyboard input and decides what to show — the WebGL
 * scene, or a CSS poster while it loads, when WebGL is unavailable, or if the scene crashes.
 */
export default function OrbitStage({light, className = ''}: OrbitStageProps) {
    const stageRef = useRef<HTMLDivElement>(null);
    const rotation = useMemo(() => new GlobeRotation(), []);

    const [sceneReady, setSceneReady] = useState(false);
    const [interacted, setInteracted] = useState(false);
    const [dragging, setDragging] = useState(false);

    const reducedMotion = useReducedMotion() ?? false;
    const webglAvailable = useMemo(isWebGLAvailable, []);

    // `near` flips once, a viewport ahead of the stage, and starts the download.
    // `visible` follows the stage in and out of view and pauses the render loop.
    const near = useInView(stageRef, {once: true, margin: '100% 0px'});
    const visible = useInView(stageRef);

    const handleReady = useCallback(() => setSceneReady(true), []);

    const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
        // Capture keeps the drag alive when the pointer leaves the stage.
        event.currentTarget.setPointerCapture(event.pointerId);
        rotation.startDrag(event.clientX, event.clientY);
        setDragging(true);
        setInteracted(true);
    };

    const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
        rotation.dragTo(event.clientX, event.clientY, event.pointerType !== 'touch');
    };

    const handlePointerEnd = () => {
        rotation.endDrag();
        setDragging(false);
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        const step = ARROW_KEY_ROTATION[event.key];
        if (!step) return;

        // Arrow keys would otherwise scroll the page while the globe has focus.
        event.preventDefault();
        if (step.spin) rotation.spin(step.spin);
        if (step.tilt) rotation.tilt(step.tilt);
        setInteracted(true);
    };

    const poster = (
        <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
            <div className="globe-poster aspect-square w-[56%] rounded-full"/>
        </div>
    );

    if (!webglAvailable) {
        return (
            <div ref={stageRef} className={`relative ${className}`}>
                {poster}
                <p className="absolute inset-x-0 bottom-4 mx-auto max-w-xs text-center text-sm text-dim">{ORBIT.fallback}</p>
            </div>
        );
    }

    return (
        <div
            ref={stageRef}
            // A focusable, labelled group: keyboard users can reach the globe and turn it.
            role="group"
            tabIndex={0}
            aria-label={ORBIT.keyboardHint}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onKeyDown={handleKeyDown}
            className={`relative touch-pan-y select-none ${dragging ? 'cursor-grabbing' : 'cursor-grab'} ${className}`}
        >
            {/* The poster stays underneath until the scene has drawn, then fades out. */}
            <div className={`absolute inset-0 transition-opacity duration-1000 ${sceneReady ? 'opacity-0' : 'opacity-100'}`}>
                {poster}
            </div>

            {near && (
                <ErrorBoundary fallback={poster}>
                    <Suspense fallback={null}>
                        <div className={`absolute inset-0 transition-opacity duration-1000 ${sceneReady ? 'opacity-100' : 'opacity-0'}`}>
                            <OrbitScene
                                rotation={rotation}
                                light={light}
                                active={visible}
                                reducedMotion={reducedMotion}
                                onReady={handleReady}
                            />
                        </div>
                    </Suspense>
                </ErrorBoundary>
            )}

            <p
                aria-hidden="true"
                className={`eyebrow pointer-events-none absolute inset-x-0 bottom-3 text-center text-dim transition-opacity duration-700 ${interacted ? 'opacity-0' : 'opacity-100'}`}
            >
                {sceneReady ? ORBIT.hint : ORBIT.loading}
            </p>
        </div>
    );
}
