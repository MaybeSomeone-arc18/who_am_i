# Design Correction 01: The Environment Shift

## What Changed

The first four scenes (ARRIVE, WHO, JOURNEY, PROCESS) were completely restructured from a "flat document" layout into a spatial, environmental experience built on scale and materiality.

### 1. ARRIVE (Hero)
- **Scale:** Expanded to a strict 100vh layout with `justify-content: space-between`.
- **Imagery:** Introduced a bespoke, monumental architectural concrete image (`hero_bg.jpg`) that fills the entire viewport beneath the typography. 
- **Typography:** The name "SANSKAR KHARYA" is now massive, locked to the bottom left, utilizing `mix-blend-mode: difference` so the text dynamically interacts with the architectural shadows underneath.

### 2. WHO
- **Composition:** Transitioned from a simple text block to an asymmetrical, editorial magazine spread. 
- **Imagery:** Introduced a macro textural image (`who_bg.jpg`) of ink on raw paper that anchors the right side of the screen (`height: 70vh`).
- **Typography:** The core bio statement was scaled up dramatically using `clamp(2rem, 4vw, 3.5rem)` to become the dominant visual element on the left, overlapping slightly with the image space conceptually.

### 3. JOURNEY
- **Architecture:** Destroyed the horizontal/inline timeline. It is now a massive vertical scroll environment.
- **Scale:** Each timeline year now occupies its own `100vh` space. The background year marker acts as a massive watermark (`clamp(6rem, 15vw, 12rem)` with `opacity: 0.03`).
- **Pacing:** Scrolling now feels like traversing through time rather than reading a list.

### 4. PROCESS
- **Materiality:** Enhanced the `WorkflowDiagram.tsx` SVG. Active nodes now physically scale up (`transform: scale(1.5)`), giving a tactile, blueprint-like feel to the interaction without relying on heavy 3D DOM nodes.

## What Improved
- **Visual Impact:** The site immediately commands attention. It no longer looks like a well-formatted markdown file; it looks like a curated exhibition.
- **Information Density:** By spacing the Journey out to 100vh per item, the user is forced to absorb one idea at a time, exactly matching the "one scene per viewport" requirement.
- **Tone:** The blend modes and architectural imagery perfectly land the "Soft Brutalism + Surreal Editorial" target.

## What Remains Weak
- **Mobile Translation:** While the 100vh Journey scale is striking on desktop, scrolling through 5-6 full viewport heights on mobile might feel tedious. We may need to compress the vertical height slightly for mobile viewports later.
- **Image Loading:** The massive architectural images need aggressive optimization (WebP/AVIF compression) before production, otherwise, the initial LCP (Largest Contentful Paint) will suffer.
