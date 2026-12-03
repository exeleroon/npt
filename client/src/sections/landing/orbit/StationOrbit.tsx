import {useRef} from "react";
import {useFrame} from "@react-three/fiber";
import {Group} from "three";
import {STATION_ORBIT} from "./orbitConfig.ts";

interface StationOrbitProps {
    /** False under "reduce motion": the station is shown parked on its orbit. */
    animated: boolean;
}

// Where on the lap the station sits before it starts moving — chosen so it is in front of
// the planet, upper right, on the first frame.
const INITIAL_ANGLE = 0.9;

const STARLIGHT = '#f4f0e8';
const DAWN = '#e9c08a';

/** The station's inclined orbit and Veyra One travelling along it. */
export default function StationOrbit({animated}: StationOrbitProps) {
    const stationRef = useRef<Group>(null);
    const angleRef = useRef(INITIAL_ANGLE);

    useFrame((_, delta) => {
        const station = stationRef.current;
        if (!station) return;

        if (animated) {
            angleRef.current += STATION_ORBIT.angularSpeed * delta;
        }

        const angle = angleRef.current;
        station.position.set(Math.cos(angle) * STATION_ORBIT.radius, 0, Math.sin(angle) * STATION_ORBIT.radius);
        // Keep the solar arrays tangent to the direction of travel.
        station.rotation.y = -angle;
    });

    return (
        <group rotation-x={STATION_ORBIT.inclination}>
            {/* The orbit: a hair-thin torus lying in the group's XZ plane. */}
            <mesh rotation-x={Math.PI / 2}>
                <torusGeometry args={[STATION_ORBIT.radius, 0.0022, 6, 220]}/>
                <meshBasicMaterial color={STARLIGHT} transparent opacity={0.3}/>
            </mesh>

            <group ref={stationRef}>
                {/* Hull and two solar arrays — at this size, silhouette is all that reads. */}
                <mesh>
                    <boxGeometry args={[0.036, 0.036, 0.06]}/>
                    <meshBasicMaterial color={STARLIGHT}/>
                </mesh>
                <mesh position={[0, 0, 0.085]}>
                    <boxGeometry args={[0.06, 0.005, 0.08]}/>
                    <meshBasicMaterial color={DAWN}/>
                </mesh>
                <mesh position={[0, 0, -0.085]}>
                    <boxGeometry args={[0.06, 0.005, 0.08]}/>
                    <meshBasicMaterial color={DAWN}/>
                </mesh>
            </group>
        </group>
    );
}
