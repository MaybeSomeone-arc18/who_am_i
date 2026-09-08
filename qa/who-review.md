# WHO Review 01: Single Editorial Composition

## What Was Changed
The `WHO` section was previously a 2-column stacked layout that felt disjointed and somewhat generic ("text placed onto a page"). It has been rewritten into a single, highly integrated editorial composition.

- **Dominant Visual:** The `who_bg.jpg` paper/ink texture image was expanded to occupy the majority of the right side (`85vh` height) and positioned as the anchor for the entire composition.
- **Copy Structure:** The core statement ("I like figuring out how things work...") was blown up into a dominant left-aligned display element. The bio paragraph was tucked neatly beneath it as a secondary reading element.
- **Micro-Annotations:** Added a tiny cursive/handwritten annotation ("* Building the tools I want to use.") with a hand-drawn SVG arrow pointing generally toward the texture. Added a tiny "FIG. 1 / RAW FORM" metadata tag to the bottom right of the image.
- **Movement:** A custom `WhoEditorial` Client Component was created to hook into `window.scrollY`. 
  - The left text column drifts at one speed.
  - The right image drifts at a slightly different speed (counter-parallax).
  - The annotations are hidden initially and fade in (with a slight transform reveal) as the user scrolls deep into the scene.

## Validation Results
- The composition now feels like a highly intentional magazine spread rather than a SaaS landing page.
- `lint`, `tsc`, and `build` completed successfully with 0 errors.

## Remaining Considerations
- The handwritten annotation relies on a cursive fallback or `var(--font-newsreader)` italic. The SVG arrow provides the "hand-drawn" feel effectively without needing an entirely new web font.
- The scroll-reveal threshold for the annotations is set to `0.4` progress through the component. Depending on screen height, it should pop in smoothly exactly when the user lands on the section.
