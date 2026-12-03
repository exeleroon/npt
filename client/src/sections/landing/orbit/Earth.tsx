import {useMemo} from "react";
import {useLoader} from "@react-three/fiber";
import {BackSide, AdditiveBlending, SRGBColorSpace, TextureLoader, Vector3} from "three";
import {
    ATMOSPHERE_FRAGMENT_SHADER,
    ATMOSPHERE_VERTEX_SHADER,
    EARTH_FRAGMENT_SHADER,
    EARTH_VERTEX_SHADER,
} from "./earthShaders.ts";
import {EARTH_TEXTURES, SCENE} from "./orbitConfig.ts";

interface EarthProps {
    /**
     * Direction towards the sun. The scene mutates this one Vector3 every frame; both materials
     * hold a reference to it, so neither needs to be told when the light moves.
     */
    sunDirection: Vector3;
}

// Greenwich faces +X on three's sphere; this turn brings the Atlantic to the camera on first paint.
const INITIAL_LONGITUDE = -1.9;

// How deep into the halo the planet's edge sits — see the shader. Derived from the scale, so
// changing SCENE.atmosphereScale keeps the glow aligned with the limb.
const HALO_DEPTH = Math.sqrt(1 - 1 / SCENE.atmosphereScale ** 2);

/** The planet and its atmosphere. Suspends until both textures are loaded. */
export default function Earth({sunDirection}: EarthProps) {
    const [dayMap, nightMap] = useLoader(TextureLoader, [EARTH_TEXTURES.day, EARTH_TEXTURES.night]);

    const earthUniforms = useMemo(() => {
        // The shaders output through three's colour pipeline, so the maps must be declared sRGB.
        for (const map of [dayMap, nightMap]) {
            map.colorSpace = SRGBColorSpace;
            map.anisotropy = 8;
        }

        return {
            dayMap: {value: dayMap},
            nightMap: {value: nightMap},
            sunDirection: {value: sunDirection},
        };
    }, [dayMap, nightMap, sunDirection]);

    const atmosphereUniforms = useMemo(() => ({
        sunDirection: {value: sunDirection},
        haloDepth: {value: HALO_DEPTH},
    }), [sunDirection]);

    return (
        <>
            <group rotation-z={SCENE.axialTilt}>
                <mesh rotation-y={INITIAL_LONGITUDE}>
                    <sphereGeometry args={[1, SCENE.earthSegments, SCENE.earthSegments]}/>
                    <shaderMaterial
                        vertexShader={EARTH_VERTEX_SHADER}
                        fragmentShader={EARTH_FRAGMENT_SHADER}
                        uniforms={earthUniforms}
                    />
                </mesh>
            </group>

            <mesh scale={SCENE.atmosphereScale}>
                <sphereGeometry args={[1, 64, 64]}/>
                <shaderMaterial
                    vertexShader={ATMOSPHERE_VERTEX_SHADER}
                    fragmentShader={ATMOSPHERE_FRAGMENT_SHADER}
                    uniforms={atmosphereUniforms}
                    side={BackSide}
                    blending={AdditiveBlending}
                    transparent
                    depthWrite={false}
                />
            </mesh>
        </>
    );
}
