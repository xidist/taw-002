layout(location = 0) out vec4 fragColor;

// 0 keeps the original shading. 1 gives the colors a flatter print look.
const float flatLook = 1.0;
const float pi = 3.14159265;
const vec3 orange = vec3(0.90, 0.43, 0.10);
const vec3 mustard = vec3(0.83, 0.65, 0.18);
const vec3 avocado = vec3(0.38, 0.48, 0.13);

float cosineEase(float t)
{
    return 0.5 - 0.5 * cos(pi * clamp(t, 0.0, 1.0));
}

void main()
{
    vec4 source = texture(sTD2DInputs[0], vUV.st);
    float peak = max(source.r, max(source.g, source.b));
    vec3 hue = source.rgb / max(peak, 0.0001);
    float greenShare = hue.g / max(hue.r + hue.g, 0.0001);
    float t = clamp((greenShare - 0.35) / 0.54, 0.0, 1.0);

    // Run the ramp from the upper left toward the lower right.
    float diagonal = 0.89 - vUV.t + 0.60 * (vUV.s - 0.5);
    float ramp = clamp(diagonal / 0.78, 0.0, 1.0);
    vec3 orangeToMustard = mix(orange, mustard, cosineEase(ramp / 0.45));
    vec3 palette = mix(orangeToMustard, avocado, cosineEase((ramp - 0.45) / 0.55));
    float strength = smoothstep(0.21, 0.34, greenShare)
                   * (1.0 - smoothstep(0.12, 0.38, hue.b));

    // Base brightness on the source so dark fills and alpha edges stay intact.
    float coverage = max(source.a, 0.0001);
    float unscaledPeak = clamp(peak / coverage, 0.0, 1.0);
    float referencePeak = mix(0.92, 0.48, t);
    float shade = clamp(unscaledPeak / referencePeak, 0.0, 1.0);
    float printShade = mix(shade, smoothstep(0.035, 0.37, shade), flatLook);
    vec3 recolored = palette * printShade * coverage;

    fragColor = TDOutputSwizzle(vec4(mix(source.rgb, recolored, strength), source.a));
}
