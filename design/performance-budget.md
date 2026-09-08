# Performance Budget

To ensure the site feels "dynamic without feeling slow" and hits a consistent 60fps (120fps on ProMotion displays), we enforce a strict performance budget.

## Core Metrics Goal
- **First Contentful Paint (FCP)**: < 0.8s
- **Time to Interactive (TTI)**: < 1.2s
- **Cumulative Layout Shift (CLS)**: 0.0 (Strictly enforced by pre-allocating space for images/panes).
- **Frames Per Second**: 60fps stable, zero dropped frames during scroll.

## Bundle Budgets
- **HTML/CSS**: < 50kb gzipped.
- **JavaScript (Main Thread)**: < 80kb gzipped. We will avoid heavy frameworks (like full Three.js) if possible, opting for lightweight vanilla JS or a minimal React/Vue wrapper if componentization is necessary. The motion system will be a bespoke, centralized RAF loop.
- **Images (Initial Load)**: < 500kb. Critical above-the-fold images only.
- **Images (Lazy Loaded)**: WebP or AVIF formats strictly enforced. Dithered terminal images must be aggressive 1-bit PNGs (< 10kb).

## Motion / RAF Loop Rules
To maintain scroll parity and avoid jank:
1. **Passive Event Listeners**: All wheel/touch/scroll listeners must be marked `{ passive: true }`.
2. **Centralized RAF**: There is only *one* `requestAnimationFrame` loop running globally. Individual components subscribe to the global `scrollProgress` rather than attaching their own scroll listeners.
3. **No Layout Thrashing**: Animations rely exclusively on `transform` and `opacity`. Animating `width`, `height`, `top`, `left`, or `margin` is strictly forbidden.
4. **Will-Change**: Applied sparingly only to elements currently animating (e.g., Deep Dive panes sliding in).

## Tier 2 & Tier 3 Budgets (Canvas/WebGL)
- **Resolution**: Rendered at native device pixel ratio, but capped at `1.5x` to save GPU memory on high-density displays (e.g., 4k screens).
- **Intersection Observer**: The Canvas/WebGL context is entirely paused/frozen when its container is not intersecting the viewport.
- **Shaders**: WebGL fragment shaders (the 1% surreal moments) must execute under 2ms per frame. No complex lighting calculations; strictly 2D texture distortion or color math.

## Progressive Enhancement & Fallbacks
- **JS Disabled**: The site functions entirely as a static HTML document. The 11 scenes stack normally. Links open in new tabs instead of Deep Dive overlay panes.
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: 
  - Central RAF loop disables all parallax offsets.
  - Scene transitions are replaced with `0ms` opacity toggles.
  - Canvas/WebGL scenes fall back to static WebP images.
- **Battery Saver / Low Power Mode**: Detectable via `requestVideoFrameCallback` frame dropping or assumed on low-end mobile. Disables Tier 3 animations entirely.
