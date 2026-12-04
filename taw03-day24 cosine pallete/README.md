# TAW03 Day 24: Cosine Palette Bullseye

I wanted to figure out how to make the soft rainbow rings in Spotify Wrapped 2026, so I started with one circle in TouchDesigner. The Wrapped header was my visual reference; the cosine palette is how I made my version.

**[▶ Play Your Top Songs 2026](https://taw03-day24-spotify-wrapped-2026.greenbasket2.chatgpt.site/)** · [Spotify Wrapped reference](#spotify-wrapped-2026)

![Cyan-centered bullseye and its TouchDesigner node network](screenshots/cyan-center.png)

## The patch

1. **Ramp TOP:** Make a circular grayscale gradient.
2. **Level TOP:** Invert it so the center is bright and the outside is dark. The brightness is the palette input, `t`.
3. **GLSL TOP:** Sample `t` and offset a cosine for each RGB channel. The offsets decide where each color peaks.
4. **Finishing pass:** Use `smoothstep` to fade the outer color into charcoal and blend icy cyan into the center.

Open [NewProject.toe](NewProject.toe) in TouchDesigner and inspect `ramp1` → `level1` → `glsl1`. The saved `.toe` is the first color pass. The screenshots show the later charcoal fade and cyan-center adjustments.

| Grayscale input | Cosine rings on charcoal |
| --- | --- |
| ![Circular ramp inverted by a Level TOP](screenshots/distance-map.png) | ![RGB cosine rings with a charcoal perimeter](screenshots/cosine-bands.png) |

## Spotify Wrapped 2026

The color bands in this header are what got me started.

[![Spotify Wrapped 2026 playlist header, opening Your Top Songs 2026](screenshots/spotify-wrapped-2026.png)](https://taw03-day24-spotify-wrapped-2026.greenbasket2.chatgpt.site/)

<!-- Spotify embed markup, retained for HTML use.
<iframe data-testid="embed-iframe" style="border-radius:12px" src="https://open.spotify.com/embed/playlist/37i9dQZEVXgB1M1imijS3i?utm_source=generator&si=b9c25f5f36024cca" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
-->

[▶ Open the Spotify player](https://open.spotify.com/embed/playlist/37i9dQZEVXgB1M1imijS3i?utm_source=generator&si=b9c25f5f36024cca) or [open the playlist in Spotify](https://open.spotify.com/playlist/37i9dQZEVXgB1M1imijS3i?si=c15c09abe28048c5).

[Changelog](CHANGELOG.md)
