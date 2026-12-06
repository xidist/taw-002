layout(location = 0) out vec4 fragColor;
uniform vec4 uControl; // x: seconds, y: view index

#ifdef AUDIO_REACTIVE
uniform vec3 uAudio; // bass, mids, highs
const vec3 dendriteInk = vec3(0.38, 0.48, 0.13);
const vec3 terminalInk = vec3(0.90, 0.43, 0.10);
const vec3 axonInk = vec3(0.83, 0.65, 0.18);
const vec3 thirdCellInk = vec3(0.64, 0.65, 0.18);
const vec3 walnutInk = vec3(0.45, 0.24, 0.12);
#else
const vec3 dendriteInk = vec3(0.08, 0.78, 0.67);
const vec3 terminalInk = vec3(1.00, 0.27, 0.48);
const vec3 axonInk = vec3(1.00, 0.71, 0.29);
const vec3 thirdCellInk = vec3(0.37, 0.53, 1.0);
#endif

float dotShape(vec2 p, vec2 center, float radius)
{
    return 1.0 - smoothstep(radius - 0.002, radius + 0.002, length(p - center));
}

vec2 curve(vec2 a, vec2 b, vec2 c, float t)
{
    return mix(mix(a, b, t), mix(b, c, t), t);
}

float strand(vec2 p, vec2 a, vec2 b, vec2 c, float width)
{
    float distanceToEdge = 1.0;
    vec2 start = a;
    for (int step = 1; step <= 5; ++step) {
        vec2 end = curve(a, b, c, float(step) / 5.0);
        vec2 direction = end - start;
        float h = clamp(dot(p - start, direction) / max(dot(direction, direction), 0.000001), 0.0, 1.0);
        float t = (float(step - 1) + h) / 5.0;
        distanceToEdge = min(distanceToEdge, length(p - start - direction * h) - width * mix(1.0, 0.38, t));
        start = end;
    }
    float core = 1.0 - smoothstep(-0.001, 0.002, distanceToEdge);
    return core * 0.76 + 0.24 * exp(-max(distanceToEdge, 0.0) * 90.0);
}

vec3 spark(vec2 p, vec2 position, vec3 tint, float intensity)
{
    float d = length(p - position);
    return intensity * (tint * exp(-d * 65.0) + vec3(1.0, 0.90, 0.73) * dotShape(p, position, 0.005));
}

vec3 cell(vec2 p, vec2 soma, float size, vec3 tint, float phase, vec3 energy)
{
    vec2 q = (p - soma) / size;
    float angle = atan(q.y, q.x + 0.00001);
    float edge = 0.14 + 0.023 * sin(3.0 * angle + 0.5) + 0.010 * sin(7.0 * angle) + 0.052 * energy.x;
    float d = length(q) - edge;
    float membrane = exp(-abs(d) * 23.0);
    float interior = 1.0 - smoothstep(-0.03, 0.012, d);
    float nucleus = dotShape(q, vec2(-0.008, 0.02), 0.064);
    vec3 result = tint * ((0.34 + 0.7 * energy.x) * interior + (0.44 + 0.65 * energy.x) * membrane);
    result += tint * (0.19 + 0.18 * sin(phase * 6.2831853)) * nucleus;
    result += vec3(1.0, 0.83, 0.65) * dotShape(q, vec2(-0.022, 0.031), 0.012) * 0.7;

    for (int i = 0; i < 5; ++i) {
        float heading = 1.12 + float(i) * 0.99;
        vec2 direction = vec2(cos(heading), sin(heading));
        vec2 side = vec2(-direction.y, direction.x);
        vec2 joint = direction * (0.35 + 0.04 * sin(float(i) * 4.3));
        result += tint * strand(q, vec2(0.0), direction * 0.23 + side * 0.10, joint, 0.032);
        for (int j = 0; j < 3; ++j) {
            float turn = float(j - 1);
            vec2 split = joint * (0.78 + 0.10 * float(j));
            vec2 tip = joint + direction * (0.37 - 0.06 * abs(turn)) + side * turn * 0.21;
            result += tint * (1.0 + 0.5 * energy.y) * strand(q, split, joint + direction * 0.14 + side * turn * 0.02, tip, 0.013);
            vec2 fork = mix(split, tip, 0.72);
            result += tint * 0.65 * strand(q, fork, fork + side * 0.047, tip + side * 0.11, 0.008);
        }
    }
    return result;
}

vec3 closeup(vec2 p, float time, vec3 energy)
{
    vec2 soma = vec2(-0.37, -0.02);
    vec2 bend = vec2(0.10, -0.22);
    vec2 hub = vec2(0.48, 0.01);
    float phase = fract(time / 8.0);
    vec3 result = cell(p, soma, 0.59, dendriteInk, phase, energy);
    vec3 axonColor = axonInk;
#ifdef AUDIO_REACTIVE
    axonColor = mix(walnutInk, axonInk, 0.12 + 0.88 * energy.y);
#endif
    result += axonColor * (1.0 + 0.8 * energy.y) * strand(p, soma, bend, hub, 0.024 + 0.012 * energy.y);
    float mainPulse = clamp(phase * 1.7, 0.0, 1.0);
    result += spark(p, curve(soma, bend, hub, mainPulse), axonInk, (0.9 + 1.2 * energy.y) * (1.0 - smoothstep(0.56, 0.65, phase)));

    for (int i = 0; i < 5; ++i) {
        float spread = float(i - 2);
        vec2 tip = vec2(0.78 - 0.030 * abs(spread), 0.076 + spread * 0.145);
        vec2 elbow = hub + vec2(0.12, spread * 0.033);
        result += terminalInk * strand(p, hub, elbow, tip, 0.014);
        result += terminalInk * (1.0 + 0.9 * energy.z) * dotShape(p, tip, 0.013 + 0.002 * abs(spread));
        float terminalPhase = clamp((phase - 0.54) * 4.4, 0.0, 1.0);
        float intensity = smoothstep(0.54, 0.61, phase) * (1.0 - smoothstep(0.87, 0.99, phase));
        result += spark(p, curve(hub, elbow, tip, terminalPhase), terminalInk, 0.70 * intensity);
        result += terminalInk * energy.z * exp(-length(p - tip) * 45.0);
    }
    return result;
}

vec3 synapses(vec2 p, float time, vec3 energy)
{
    const vec2 somas[3] = vec2[3](vec2(-0.63, 0.04), vec2(-0.02, -0.16), vec2(0.61, 0.11));
    const vec3 tints[3] = vec3[3](dendriteInk, terminalInk, thirdCellInk);
    vec3 result = vec3(0.0);
    for (int i = 0; i < 3; ++i) {
        result += cell(p, somas[i], i == 1 ? 0.40 : 0.34, tints[i], time / 8.0 - float(i) * 0.27, energy);
    }
    for (int i = 0; i < 2; ++i) {
        vec2 a = somas[i];
        vec2 nextSoma = somas[i + 1];
        vec2 receptor = nextSoma + vec2(-0.22, 0.025);
        vec2 terminal = receptor - vec2(0.035, 0.0);
        vec2 bend = mix(a, terminal, 0.55) + vec2(0.025, i == 0 ? 0.19 : -0.22);
        vec3 axonColor = tints[i];
#ifdef AUDIO_REACTIVE
        axonColor = mix(walnutInk, axonColor, 0.40 + 0.60 * energy.y);
#endif
        result += axonColor * (1.0 + 0.9 * energy.y) * strand(p, a, bend, terminal, 0.015 + 0.009 * energy.y);
        result += tints[i] * dotShape(p, terminal, 0.012);
        result += tints[i + 1] * strand(p, nextSoma, nextSoma + vec2(-0.10, -0.015), receptor, 0.017);
        result += tints[i + 1] * dotShape(p, receptor, 0.008);
        float phase = fract(time / 8.0 - float(i) * 0.29);
        float travel = clamp(phase / 0.43, 0.0, 1.0);
        result += spark(p, curve(a, bend, terminal, travel), axonInk, 1.2 * (1.0 - smoothstep(0.43, 0.50, phase)));
        result += axonInk * energy.z * exp(-length(p - terminal) * 45.0);
        for (int particle = 0; particle < 3; ++particle) {
            float flight = (phase - 0.43) * 7.0 - float(particle) * 0.16;
            float light = smoothstep(0.0, 0.18, flight) * (1.0 - smoothstep(0.76, 1.0, flight));
            vec2 position = mix(terminal, receptor, clamp(flight, 0.0, 1.0));
            position.y += float(particle - 1) * 0.010;
            result += spark(p, position, axonInk, light * (0.8 + energy.z));
        }
    }
    return result;
}

void main()
{
    float seconds = mod(uControl.x, 8.0);
    vec2 p = (vUV.st - 0.5) * vec2(uTDOutputInfo.res.z / uTDOutputInfo.res.w, 1.0);
    vec3 energy = vec3(0.0);
#ifdef AUDIO_REACTIVE
    energy = 1.0 - exp(-max(uAudio, vec3(0.0)));
    vec3 background = vec3(0.014, 0.010, 0.006) + walnutInk * 0.14 * exp(-dot(p, p) * 4.0);
    p *= 1.08;
#else
    vec3 background = vec3(0.016, 0.024, 0.054) + vec3(0.022, 0.022, 0.038) * exp(-dot(p, p) * 4.0);
#endif
    vec3 signal = uControl.y < 0.5 ? synapses(p, seconds, energy) : closeup(p, seconds, energy);
    fragColor = TDOutputSwizzle(vec4(background + 1.0 - exp(-signal), 1.0));
}
