# Day 26 · Orange-to-green cosine palette

A TouchDesigner study in flat ’70s color. Burnt orange at the top of the panel fades diagonally through mustard into avocado green. A GLSL Multi TOP applies the palette to the existing artwork while preserving its alpha and dark shapes.

## Open the project

Open [day-26-cosine-palette.toe](day-26-cosine-palette.toe) in TouchDesigner 2025.32820. In `/project1`, follow `constant1` → `glslmulti1` → `center_pane` → `layout5`.

- `glslmulti1` contains the running pixel shader. [orange-green-cosine.frag](orange-green-cosine.frag) is the editable GLSL source.
- `center_pane` crops the full-height middle third to **85 × 256** pixels.
- `layout5` places three copies of the cropped panel next to each other. To use it as the network backdrop, enable its blue Display flag and select **Display → Backdrop TOPs** from the network background menu.

See the [changelog](CHANGELOG.md) for this checkpoint.
