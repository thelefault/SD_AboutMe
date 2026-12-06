// Original procedural water-caustics shader (WebGL 1 / GLSL ES 1.00).
export const waterVertex = `
attribute vec2 a_position;
void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
}`;

export const waterFragment = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 u_resolution;
uniform float u_time;

vec2 hash2(vec2 p) {
    // Bounded input keeps the hash usable on mediump devices.
    p = mod(p, 61.0);
    vec2 q = vec2(dot(p, vec2(41.0, 23.0)),
                  dot(p, vec2(17.0, 47.0)));
    return fract(sin(q * 0.17) * 437.0);
}

// Distance between the two nearest moving Voronoi sites.
// The equal-distance contour approximates a caustic ridge.
float ridges(vec2 p, float t) {
    vec2 cell = floor(p);
    vec2 local = fract(p);
    float near1 = 8.0;
    float near2 = 8.0;
    for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
            vec2 offset = vec2(float(x), float(y));
            vec2 seed = hash2(cell + offset);
            vec2 site = 0.5 + 0.28 * sin(t + 6.2831853 * seed);
            vec2 delta = offset + site - local;
            float d = dot(delta, delta);
            near2 = min(near2, max(near1, d));
            near1 = min(near1, d);
        }
    }
    float gap = sqrt(near2) - sqrt(near1);
    float core = 1.0 - smoothstep(0.012, 0.085, gap);
    float glow = 1.0 - smoothstep(0.025, 0.20, gap);
    return 0.72 * core + 0.28 * glow;
}

void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution;
    float aspect = u_resolution.x / u_resolution.y;
    float t = u_time * 0.38;
    // Wide, compressed ripples suggest a surface viewed from below.
    vec2 p = vec2(uv.x * aspect, uv.y * 1.65) * 5.7;
    p += vec2(0.18 * sin(p.y * 1.2 + t),
              0.22 * sin(p.x * 0.7 - t * 0.81));
    p += vec2(t * 0.11, -t * 0.075);
    float light = ridges(p, t);
    float sparkle = ridges(p * 1.45 + vec2(3.1, 1.7), -t * 0.67);
    float intensity = clamp(0.78 * light + 0.22 * sparkle, 0.0, 1.0);
    // Strongest near the top; essentially invisible in lower content areas.
    float depth = smoothstep(0.23, 1.0, uv.y);
    depth *= depth;
    float alpha = depth * intensity * (0.75 + 0.25 * sin(p.x * 0.35 + p.y * 0.4 + t));
    vec3 color = vec3(0.55, 0.94, 1.0);
    gl_FragColor = vec4(color * alpha, alpha);
}`;
