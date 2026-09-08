# PROCESS Review 01: Excalidraw Blueprint

## What Was Changed
The `PROCESS` section (which previously rendered as a small, generic SVG flowchart) was extracted and rewritten into a massive, full-screen, hand-designed blueprint layout.

- **Scale & Composition:** The SVG now sits within a `80vh` sticky container, occupying the vast majority of the viewport. The background features a subtle, architectural 40px grid pattern (`opacity: 0.1`) that establishes the blueprint feel.
- **Hierarchy:** Nodes are now strictly divided by visual weight:
  - **Primary Nodes** (`IDEA`, `THINK`, `PLAN`, `BUILD`, `PUBLISH`, `ITERATE`) are rendered as large, structured boxes with high-contrast borders and serif typography.
  - **Secondary Nodes** (`OBSIDIAN`, `EXCALIDRAW`, `NOTION`, `CALENDAR`, `GITHUB`, `FEEDBACK`) are rendered as messy, hand-drawn shapes (using uneven bezier curves) pointing toward the primary flow.
- **Interaction & Scroll:** The entire section spans `120vh`. As the user scrolls through the section, `window.scrollY` calculates the local progress.
  - The architectural connecting lines (using dashed offsets) progressively draw themselves across the grid.
  - As each major primary stage is reached in the scroll progress, the corresponding node becomes fully opaque, scales up slightly (`scale(1.1)`), and receives a heavy `oxide` drop shadow, guiding the eye through the progression dynamically without requiring active hovering.

## Validation Results
- The design successfully escapes the "SaaS dashboard" aesthetic and strongly reflects spatial thinking and the real-world messy nature of Excalidraw whiteboarding.
- `lint`, `tsc`, and `build` completed successfully with 0 errors.

## Remaining Considerations
- The handwritten-style nodes use a simple hand-drawn SVG `path` instead of relying on a heavy third-party Canvas/Excalidraw library. This ensures performance remains instantaneous while preserving the thematic look.
- Since the diagram is technically large (`1200x800` internal coordinate system), it maintains proportion via `preserveAspectRatio="xMidYMid meet"`. On exceptionally narrow mobile devices, it will scale down gracefully, though the detailed annotation text will be quite small.
