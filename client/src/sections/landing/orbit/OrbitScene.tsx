import {Suspense, useEffect, useMemo, useRef} from "react";
import {Canvas, useFrame} from "@react-three/fiber";
import {Group, Vector3} from "three";
import Earth from "./Earth.tsx";
import StationOrbit from "./StationOrbit.tsx";
import {GlobeRotation} from "./GlobeRotation.ts";
import {DRAG, LIGHT_PRESETS, LightPreset, SCENE} from "./orbitConfig.ts";

interface OrbitSceneProps {
    rotation: GlobeRotation;
    light: LightPreset;
    /** False while the section is off screen — the render loop stops completely. */
    active: boolean;
    reducedMotion: boolean;
    /** Called once the textures are in and the first frame can be drawn. */
    onReady: () => void;
}

// Normalised sun direction per preset, built once.
const SUN_DIRECTIONS = new Map<LightPreset, Vector3>(
    LIGHT_PRESETS.map((preset) => [preset.value, new Vector3(...preset.sunDirection).normalize()])
);

// Frame-rate independent easing: `factor` is the share of the distance covered in one 60 fps frame.
const easeFactor = (factor: number, delta: number) => 1 - Math.pow(1 - factor, delta * 60);

interface GlobeProps extends Omit<OrbitSceneProps, 'active'> {}

function Globe({rotation, light, reducedMotion, onReady}: GlobeProps) {
    const pivotRef = useRef<Group>(null);

    // One Vector3 for the whole scene, mutated in place — see EarthProps.sunDirection. Created
    // once from the initial preset (hence the empty deps); later presets are eased to in useFrame.
    const initialLight = useRef(light);
    const sunDirection = useMemo(() => (SUN_DIRECTIONS.get(initialLight.current) ?? new Vector3(1, 0, 0)).clone(), []);

    // This component only mounts after <Earth> below has resolved its textures (same Suspense
    // boundary), so mounting is the "ready" signal.
    useEffect(() => {
        onReady();
    }, [onReady]);

    useFrame((_, delta) => {
        const pivot = pivotRef.current;
        if (!pivot) return;

        if (!reducedMotion && !rotation.isDragging) {
            rotation.spin(SCENE.autoRotateSpeed * delta);
        }

        // Under "reduce motion" the globe follows the hand exactly, with no easing tail.
        const ease = reducedMotion ? 1 : easeFactor(DRAG.damping, delta);
        pivot.rotation.y += (rotation.yaw - pivot.rotation.y) * ease;
        pivot.rotation.x += (rotation.pitch - pivot.rotation.x) * ease;

        // Glide the sun to the selected preset instead of snapping the terminator across the planet.
        const target = SUN_DIRECTIONS.get(light);
        if (target) {
            sunDirection.lerp(target, reducedMotion ? 1 : easeFactor(0.05, delta)).normalize();
        }
    });

    return (
        <group ref={pivotRef}>
            <Earth sunDirection={sunDirection}/>
            <StationOrbit animated={!reducedMotion}/>
        </group>
    );
}

/**
 * The WebGL canvas. Default-exported so OrbitSection can load it — and three.js with it —
 * as a separate chunk, only when the section is about to scroll into view.
 */
export default function OrbitScene({active, ...globeProps}: OrbitSceneProps) {
    return (
        <Canvas
            camera={{position: [0, 0, SCENE.cameraDistance], fov: SCENE.cameraFov}}
            dpr={[1, SCENE.maxDpr]}
            gl={{antialias: true, alpha: true, powerPreference: 'high-performance'}}
            frameloop={active ? 'always' : 'never'}
            // The page must keep scrolling when a finger lands on the canvas; only horizontal drags rotate.
            style={{touchAction: 'pan-y'}}
        >
            <Suspense fallback={null}>
                <Globe {...globeProps}/>
            </Suspense>
        </Canvas>
    );
}
