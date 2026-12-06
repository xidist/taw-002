layout(location = 0) out vec4 fragColor;
uniform vec2 uOilBlend; // x: seconds, y: footage mix

float roundedBox(vec2 p, vec2 halfSize, float radius)
{
    vec2 d = abs(p) - halfSize + radius;
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
}

float grain(vec2 p)
{
    return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

void main()
{
    vec2 uv = vUV.st;
    vec2 p = uv - 0.5;
    float xRamp = texture(sTD2DInputs[0], vec2(uv.x, 0.5)).r;
    float clock = mod(uOilBlend.x, 16.0) * 6.283185307 / 16.0;
    float noise = grain(floor(uv * vec2(730.0, 420.0))) - 0.5;

    float trayDistance = roundedBox(p + vec2(0.0, 0.006), vec2(0.468, 0.453), 0.064);
    float tray = 1.0 - smoothstep(-0.002, 0.003, trayDistance);
    float inset = 1.0 - smoothstep(-0.026, -0.012, trayDistance);
    vec3 trayFace = mix(vec3(0.020, 0.049, 0.20), vec3(0.052, 0.22, 0.66), clamp(0.32 + uv.y * 0.52 + noise * 0.16, 0.0, 1.0));
    // Broad, curved waves travel across the recessed blue tray.
    float wavePhase = 37.0 * (p.y + 0.26 * p.x) + 2.0 * sin(5.0 * p.x + clock) - 2.0 * clock;
    float wave = 0.5 + 0.5 * sin(wavePhase);
    float crest = smoothstep(0.66, 0.98, wave);
    float trough = 1.0 - smoothstep(0.04, 0.39, wave);
    trayFace *= 1.0 - 0.40 * trough;
    trayFace = mix(trayFace, vec3(0.10, 0.44, 0.86), 0.42 * crest);
    vec3 trayRim = mix(vec3(0.036, 0.12, 0.46), vec3(0.115, 0.33, 0.73), uv.y);
    vec3 color = mix(vec3(0.009, 0.012, 0.035), mix(trayRim, trayFace, inset), tray);

    vec2 fillet = vec2(p.x + 0.026, p.y + p.x * 0.140 - 0.010);
    float halfHeight = mix(0.334, 0.236, xRamp) + 0.015 * sin(6.0 * p.x + 1.2);
    vec2 q = abs(fillet / vec2(0.415, halfHeight));
    float cut = pow(pow(q.x, 3.4) + pow(q.y, 2.9), 1.0 / 3.1) - 1.0;
    float fleshMask = 1.0 - smoothstep(-0.004, 0.006, cut);
    float thickness = smoothstep(-0.025, -0.004, cut);

    vec3 oil = texture(sTD2DInputs[1], uv).rgb;
    float oilTone = dot(oil, vec3(0.299, 0.587, 0.114));
    vec3 coral = mix(vec3(0.83, 0.19, 0.12), vec3(1.0, 0.54, 0.32), smoothstep(0.05, 0.86, uv.y));
    vec3 warmOil = mix(oil, vec3(1.0, 0.47, 0.32) * (0.55 + 0.66 * oilTone), 0.35);
    vec3 flesh = mix(coral, warmOil, clamp(uOilBlend.y, 0.0, 1.0));
    flesh *= mix(1.0, 0.73, thickness);

    // The seams meet toward the right, then drift gently around the bend.
    float spine = 0.59 + 0.027 * sin(fillet.y * 7.0) + 0.014 * sin(clock);
    float chevron = sqrt((xRamp - spine) * (xRamp - spine) + 0.0002);
    float layers = fillet.y * 15.2 + chevron * (9.2 + 1.6 * fillet.y);
    layers += 0.23 * sin(9.0 * fillet.x + 5.0 * fillet.y - clock);
    layers += 0.09 * sin(18.0 * fillet.x - 8.0 * fillet.y + 2.0 * clock);
    float lineDistance = abs(fract(layers) - 0.5);
    float seamWidth = 0.032 + 0.030 * (0.5 + 0.5 * sin(16.0 * fillet.y - fillet.x * 8.0));
    float seam = 1.0 - smoothstep(seamWidth, seamWidth + max(fwidth(layers), 0.010), lineDistance);
    vec3 cream = mix(vec3(0.95, 0.66, 0.48), vec3(1.0, 0.91, 0.74), 0.4 + 0.6 * oilTone);
    flesh = mix(flesh, cream, seam * 0.78);
    color = mix(color, flesh, fleshMask);

    // One band of wrap glare slides diagonally across the tray.
    float slide = -0.68 + 1.40 * fract(uOilBlend.x / 12.0);
    float glareLine = p.x * 0.66 + p.y - slide;
    float glare = 0.10 * exp(-abs(glareLine) * 24.0) + 0.25 * exp(-abs(glareLine) * 195.0);
    color = mix(color, vec3(1.0, 0.94, 0.88), glare * tray * (0.55 + 0.45 * fleshMask));
    color += noise * 0.016 * tray;
    fragColor = TDOutputSwizzle(vec4(clamp(color, 0.0, 1.0), 1.0));
}
