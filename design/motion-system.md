# Motion System

The motion system dictates how elements behave in the physical space of the archive. It respects native browser scrolling and strictly avoids scroll-jacking. The motion is velocity-aware, settling naturally into the Soft Brutalism aesthetic.

## Core Physics

### 1. Mass
Important elements (like large project imagery or monumental headers) feel heavy. They lag slightly behind standard scroll progress or require more "force" (scroll velocity) to shift completely into view, creating a sense of weight.

### 2. Inertia
Motion settles naturally. When expanding a Deep Dive pane or sliding in a new element, it doesn't snap abruptly. It decelerates smoothly (e.g., using `cubic-bezier(0.22, 1, 0.36, 1)`).

### 3. Magnetism
Only highly important interactive elements (like the "Deep Dive" trigger or an external link) exhibit magnetism. As the pointer approaches within a 20px threshold, the element gently pulls towards the cursor.

### 4. Continuity
The 11 conceptual scenes exist in one continuous environment. Elements don't disappear; they slide past, fade into the background (paper/stone), or collapse gracefully. 

### 5. Compression
In dense areas like the "EVERYTHING" archive graph, elements compress tightly together. Scrolling fast blurs them into a textural pattern; slowing down allows them to decompress and become individually legible.

### 6. Progressive Disclosure
Depth is revealed only when interaction slows down. If `scrollVelocity` is high, tooltips and hover states are disabled. When `scrollVelocity` hits zero, elements wait 150ms before "blooming" with additional data.

### 7. Directionality
Scrolling down (forward in time/depth) pushes elements up and back into the z-index. Scrolling up (returning) pulls elements forward.

### 8. Velocity Awareness
- **High Velocity**: Animations are simplified or disabled entirely. Only Tier 1 transforms run.
- **Low Velocity**: Elements parallax slightly; SVG borders draw themselves; depth layers resolve.

## Global Motion Model
The system listens to the following state variables globally via a highly optimized RequestAnimationFrame (RAF) loop:
- `scrollProgress`: `0.0` to `1.0` (overall page).
- `scrollVelocity`: `px/s`. Triggers the Velocity Awareness rules.
- `scrollDirection`: `1` (down) or `-1` (up).
- `pointerPosition`: `{x, y}` relative to viewport.
- `activeScene`: `0` to `10` (corresponding to the 11 scenes).
- `sceneProgress`: `0.0` to `1.0` (progress within the current scene).
- `reducedMotion`: Boolean. If true, all non-essential motion is disabled.

## Animation Tiers
We strictly budget our render paths.
- **Tier 1 (CSS Transform/Opacity)**: Used for 90% of the site. Expanding panes, fading text, basic parallax. Highly performant.
- **Tier 2 (SVG/Canvas)**: Used for drawing architectural hairlines, the node graph in the "EVERYTHING" scene, and dither effects on images.
- **Tier 3 (Lightweight WebGL)**: Reserved for the 1% "What the hell was that?" moments. Examples: a brief film-burn distortion on a photo hover, or a fluid displacement map simulating his visual storytelling background. Kept strictly under 2 draw calls.
