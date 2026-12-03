// GLSL for the globe. Kept as plain strings: two short shaders do not justify a bundler plugin.

// ── Earth surface ────────────────────────────────────────────────────────────
// Blends a day map and a night-lights map by how directly each point faces the sun, then adds
// a warm band along the terminator and a blue rim towards the edge of the disc.

export const EARTH_VERTEX_SHADER = /* glsl */ `
    varying vec2 vUv;
    varying vec3 vWorldNormal;
    varying vec3 vWorldPosition;

    void main() {
        vUv = uv;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);

        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;

        gl_Position = projectionMatrix * viewMatrix * worldPosition;
    }
`;

export const EARTH_FRAGMENT_SHADER = /* glsl */ `
    uniform sampler2D dayMap;
    uniform sampler2D nightMap;
    uniform vec3 sunDirection;

    varying vec2 vUv;
    varying vec3 vWorldNormal;
    varying vec3 vWorldPosition;

    void main() {
        vec3 normal = normalize(vWorldNormal);
        vec3 viewDirection = normalize(cameraPosition - vWorldPosition);

        // 1 facing the sun, 0 on the terminator, -1 at midnight.
        float sunFacing = dot(normal, normalize(sunDirection));

        // A soft edge instead of a hard line: dusk on Earth is hundreds of kilometres wide.
        float dayAmount = smoothstep(-0.1, 0.16, sunFacing);

        vec3 dayColor = texture2D(dayMap, vUv).rgb * (0.1 + 1.15 * smoothstep(-0.05, 0.65, sunFacing));

        // The night map has a faintly blue ocean; the power curve pushes it to black and keeps
        // only the city lights, which are then warmed and brightened.
        vec3 nightColor = pow(texture2D(nightMap, vUv).rgb, vec3(1.6)) * vec3(1.0, 0.8, 0.55) * 2.4;

        vec3 color = mix(nightColor, dayColor, dayAmount);

        // Sunrise / sunset: a thin orange band where day meets night.
        float twilight = smoothstep(-0.12, 0.0, sunFacing) * (1.0 - smoothstep(0.0, 0.14, sunFacing));
        color += vec3(0.95, 0.46, 0.2) * twilight * 0.045;

        // Atmosphere seen edge-on: brighter and bluer towards the limb, mostly on the lit side.
        float rim = pow(1.0 - max(dot(normal, viewDirection), 0.0), 3.2);
        color += vec3(0.28, 0.52, 1.0) * rim * (0.12 + 0.9 * dayAmount);

        gl_FragColor = vec4(color, 1.0);

        #include <tonemapping_fragment>
        #include <colorspace_fragment>
    }
`;

// ── Atmosphere halo ──────────────────────────────────────────────────────────
// A slightly larger sphere rendered inside-out with additive blending: only its edge shows,
// as a glow that fades away from the planet.

export const ATMOSPHERE_VERTEX_SHADER = /* glsl */ `
    varying vec3 vWorldNormal;

    void main() {
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
`;

export const ATMOSPHERE_FRAGMENT_SHADER = /* glsl */ `
    uniform vec3 sunDirection;
    // Value of "away" at the planet's edge: sqrt(1 - 1 / scale²) for a halo "scale" times the planet.
    uniform float haloDepth;

    varying vec3 vWorldNormal;

    void main() {
        vec3 normal = normalize(vWorldNormal);

        // The sphere is drawn inside-out, so visible normals point away from the camera (which
        // sits on +Z). "away" is 0 on the outer silhouette and grows towards the planet's edge,
        // which is exactly the falloff a halo needs: bright against the limb, fading into space.
        float away = max(-dot(normal, vec3(0.0, 0.0, 1.0)), 0.0);
        float edge = pow(clamp(away / haloDepth, 0.0, 1.0), 1.8);

        // Brightest where the halo faces the sun, never fully dark on the night side.
        float lit = 0.3 + 0.7 * smoothstep(-0.5, 0.6, dot(normal, normalize(sunDirection)));

        // Alpha carries the glow strength: with a transparent canvas, an opaque fragment here
        // would paint a black disc over the page behind the globe.
        float strength = edge * lit;
        gl_FragColor = vec4(vec3(0.34, 0.62, 1.0) * 1.8, strength);

        #include <tonemapping_fragment>
        #include <colorspace_fragment>
    }
`;
