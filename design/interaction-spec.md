# Interaction Spec

This document details the specific physics and interactions for each conceptual scene, ensuring progressive disclosure and clear spatial awareness.

## Global Scene Transitions
- **Transition**: Scenes do not "hard snap". As `sceneProgress` approaches `1.0`, the current scene's elements fade their opacity and scale down by `0.98`, receding into the background. The next scene slides up from the bottom with a slight parallax lag.
- **Reduced Motion**: Elements simply fade in/out via opacity, bypassing transform scaling and parallax.

## Specific Section Physics

### 1. Hero / Arrive
- **Entrance**: Fades in purely via opacity. No heavy loading screen.
- **Active State**: Ambient noise overlay (film grain).
- **Hover**: N/A.
- **Exit**: Scrolls up at `0.8x` speed (parallax effect), creating a sense of massive scale.

### 2. Identity (WHO)
- **Entrance**: Text lines slide up 20px while fading in, staggered by 50ms.
- **Hover**: Hovering the alias "MaybeSomeone-arc18" triggers a Tier-3 WebGL glitch (1% strange) revealing his real name, "Sanskar Kharya".
- **Exit**: Fades out directly.

### 3. Timeline (JOURNEY)
- **Active State**: A vertical structural hairline draws itself downward mapping to `sceneProgress`.
- **Hover**: Hovering a timeline node expands a minimal tooltip instantly.
- **Click**: Slides open an inline expanding drawer with more details.
- **Mobile**: Becomes a simple scrolling list. No hover; tap to expand inline.

### 4. Archive (EVERYTHING)
- **Active State**: Tier 2 Canvas rendering a compressed graph of dots.
- **Velocity**: If `scrollVelocity` is high, it remains a dense texture. If `scrollVelocity` drops to 0, dots nearest `pointerPosition` gently repel (magnetism).
- **Hover**: Nearby dots connect with hairlines.
- **Click**: Centers the dot and scrolls to the specific category.

### 5. Project Expansion (BUILD)
- **Entrance**: Large, edge-to-edge images slide up heavily.
- **Hover**: Cursor transforms into a crosshair. The image receives a subtle Ultramarine duotone flash (Tier 2 canvas/filter).
- **Click (Deep Dive)**: A bottom sheet or split-screen pane slides in from the right/bottom using a smooth `400ms` cubic bezier. The main content pushes back slightly.
- **Exit Deep Dive**: Clicking outside or hitting ESC pulls the pane back out. The main view snaps back to 100% scale.

### 6. Writing (WRITE)
- **Active State**: Clean editorial list.
- **Hover**: The structural hairline separating articles changes to Oxide.
- **Click**: Opens a Deep Dive reading pane overlay.

### 7. Visual Content (CREATE)
- **Active State**: Masonry grid. 
- **Hover**: Muted videos start playing. Photography brightens slightly.
- **Mobile**: Autoplays videos only when intersecting the center of the viewport.

### 8. Workflow (PROCESS)
- **Active State**: The "32 submissions" terminal log.
- **Hover**: Rapidly cycles through 1-bit dithered images of failure states, stopping on the "Success" state when clicked.

### 9. NOW
- **Entrance**: Text types out aggressively (like a terminal command) when scrolled into view.
- **Active State**: Blinking text cursor (classic terminal nod).

### 10. Feedback / Contact (CONNECT)
- **Entrance**: Simple fade.
- **Hover**: Links exhibit weak magnetism.
- **Click**: Copies email to clipboard with a brief "Copied" toast replacing the text.

### 11. Global Navigation (Mini-map)
- **Active State**: A vertical line on the left/right edge. As `activeScene` changes, a corresponding dot fills with Oxide.
- **Hover**: Expands to show scene text labels.
- **Click**: Smooth scrolls to the target scene using native `scrollTo({ behavior: 'smooth' })`.
