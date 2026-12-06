# Salmon Vibes

Salmon orange and cream chevrons on a cobalt tray. The Oil Projector Wheels clip moves inside the salmon while the cream chevrons ripple. Slow, curved waves travel through the cobalt tray under a diagonal wrap highlight.

## Open in TouchDesigner

Keep both project folders in the `projects` directory. Open [salmon-vibes-oil-blend.toe](salmon-vibes-oil-blend.toe) in TouchDesigner 2025.32820. The project loads the [oil-wheel clip](../oil-projector-wheels/oil-projector-wheels.mp4) from the adjacent Oil Projector Wheels folder.

- `ramp1` supplies the horizontal black-to-white gradient that positions the chevrons.
- `oil_footage` plays the silent oil-wheel clip.
- The `salmon_blend` GLSL TOP shapes the chevrons and mixes the live clip into the salmon. In **Vectors**, change the second value of `uOilBlend` from its default of **0.65** to adjust the mix.
- `projector_out` sends the 1280 × 720 composite to the Perform window.

The pixel shader is embedded in the project. [Editable GLSL source](salmon-oil-blend.frag)

## Footage credit

The oil texture uses a cropped, silent excerpt of LIQUID dot LIGHTING’s Oil Projector Wheels. Salmon Vibes tints and masks that texture and adds animated marbling and glare. The footage and composite are shared under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). [Oil Projector Wheels capture and full attribution](../oil-projector-wheels/README.md) · [Source video](https://www.youtube.com/watch?v=uAH2UcnAFg0)
