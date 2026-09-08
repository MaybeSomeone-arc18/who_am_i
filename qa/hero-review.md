# Hero Review 01: ARRIVE Section Overhaul

## What Was Changed
The `ARRIVE` section was extracted from standard grid containment and completely overhauled to function as a full-screen, asymmetrical, editorial composition.

- **Background Layer:** The surreal architectural image (`hero_bg.jpg`) is now full-bleed and spans edge-to-edge. It utilizes a subtle `-20vh` overscroll padding to allow for a pure CSS/React scroll-driven parallax effect where the background moves at 30% speed relative to scroll.
- **Foreground Layer:** Replaced standard heading alignment with massive, `15-25vw` display typography (`SANSKAR KHARYA`) aligned asymmetrically at the bottom left, bleeding slightly off the boundary. A subtle counter-parallax (`-0.1` speed) creates depth.
- **Micro Layer:** Introduced tiny, metadata signals (Category tags, "LIVING ARCHIVE V1.0") locked to the absolute top edges.
- **Copy Movement:** Relocated the core statement ("I like figuring out how things work. Then I build them.") to act as a quiet anchor adjacent to the massive name typography.

## Validation Results
- The composition is no longer locked into a rigid 720px column.
- The layers successfully establish a sense of deep architectural scale and quiet confidence.
- `lint`, `tsc`, and `build` completed successfully with 0 errors.

## Remaining Considerations
- The background image is very dark/moody (`brightness(0.75)`). This works well with `mix-blend-mode: difference` on the typography, but depending on the user's exact display calibration, the category tags might feel slightly dim.
- Scroll parallax behaves perfectly on desktop, but on mobile devices where `100vh` and address bar changes happen dynamically, the `window.scrollY` event listener might feel slightly less smooth than native OS scrolling. This is mitigated by `will-change: transform` and passive event listeners.
