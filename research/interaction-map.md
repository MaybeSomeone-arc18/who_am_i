# Interaction Map

The interaction design focuses on **Progressive Disclosure** and **Glanceability**. The user is never trapped in a maze; depth is always a choice, not a requirement.

## 1. Global Navigation & State
- **No Traditional Navbar**: The site relies on a continuous scroll or a spatial canvas.
- **Mini-Map / Anchor Dots**: A subtle indicator (e.g., a vertical line of dots or a sticky contextual label) shows the user where they are in the 11 scenes (ARRIVE -> CONNECT).
- **Filter Overlay**: A floating, minimal toggle (e.g., "Show me: [Code] [Words] [Visuals]") that dynamically dims irrelevant content across the entire scroll.

## 2. Progressive Disclosure (The 3 Depths)

**Depth 1: The Glance (Default State)**
- Information is presented as dense, visual nodes or short sentences.
- Example: A timeline node that says "April 2026: Meta Hackathon".
- Interaction: User keeps scrolling. Low cognitive load.

**Depth 2: The Hover / Tap (Context)**
- User pauses on an item.
- Interaction: Hovering over "Meta Hackathon" reveals a tooltip or expands the node slightly to show: "Built a project solo. 32 failed submissions. Succeeded at the deadline." + Tech Stack tags.
- Result: User gets the gist without leaving the main flow.

**Depth 3: The Deep Dive (Focus Mode)**
- User clicks the item.
- Interaction: The UI does *not* navigate to a new URL page. Instead, a smooth overlay, expanding card, or split-screen pane slides in.
- Result: Displays the full `description`, embedded media, and a list of `relatedItems` (e.g., the related code repo or essay). User can click a related item to pivot their context, or press `ESC` / click outside to instantly return to the exact scroll position in the main flow.

## 3. Cross-Linking & Discovery
- **Inline Linking**: If an essay mentions a project (e.g., "I built saartheye-ai"), hovering over the text highlights the project card in the background, or clicking it opens the project's Depth 3 pane.
- **The "Everything" Graph**: In the EVERYTHING scene, hovering over one node highlights connected nodes (via the `relatedItems` array in the Content Model). This visually demonstrates that his tech skills and creative skills are intertwined.

## 4. Micro-Interactions & Aesthetics
- **Speed**: Transitions must be instant (< 100ms).
- **Typography**: Large, bold declarations for scene headers, highly legible sans-serif or monospace for technical data, serif for personal essays.
- **Noise Reduction**: If the user scrolls fast, complex animations disable themselves to prevent jank.
- **Dead Ends**: There are no dead ends. Closing a deep-dive pane always returns the user to the main flow. Reaching the bottom (CONNECT) loops the experience back to the top or provides a satisfying visual conclusion.
