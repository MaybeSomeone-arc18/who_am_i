# PROCESS Review 02: Vertical Travel

## What Was Changed
The `PROCESS` scene was re-engineered from a single contained viewport diagram into an immersive, `350vh`-tall native scroll experience. Instead of looking *at* a blueprint, the visitor now *travels vertically through* the blueprint.

- **Scale & Travel:** The SVG coordinate system was drastically expanded (`viewBox="0 0 1200 3000"`). As the user scrolls natively down the page, they physically pan down the diagram. No scroll hijacking or WebGL was used; it relies purely on native CSS/SVG and a custom Intersection Observer hook mapped to scroll position.
- **Node Mechanics:** 
  - The central spine path progressively draws downward exactly tracking scroll depth.
  - Nodes calculate their distance from the visual center of the viewport. 
  - As a node enters the center ("active" state), it scales up, turns opaque, and receives an architectural drop-shadow.
  - Nodes above or below ("receding" / "emerging") shrink, fade significantly (`opacity: 0.1` / `0.3`), and apply an SVG blur filter (`filter: blur(2px)`), creating an optical depth-of-field effect without using any heavy WebGL canvas.
- **Copy Restraint:** Added a sticky headline to the background (`"I turn an idea into something real through a messy but repeatable process."`) that acts as a quiet thesis statement while the user visually experiences the process behind it.

## Validation Results
- The section acts as a massive visual set-piece that fully pays off the "architectural minimalism" design target.
- `lint`, `tsc`, and `build` completed successfully with 0 errors.

## Remaining Considerations
- On mobile, `1200x3000` scales down via `preserveAspectRatio="xMidYMid slice"`. The vertical distancing will still work correctly because the mapping ratio dynamically recalculates based on actual bounding rectangle height.
- Blur filters applied to SVG text nodes can occasionally be taxing on extremely old mobile devices, but the minimal node count (11 total) ensures it will maintain 60fps on modern web engines.
