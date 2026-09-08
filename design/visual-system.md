# Visual System

## The Core Concept: "The Architecture of a Journey"
This visual system represents a bridge between Sanskar's creative past (film, photography, storytelling) and his technical present (AI, systems architecture, engineering). It rejects the neon/dark-mode developer aesthetic in favor of **Soft Brutalism, Surreal Editorial, Architectural Minimalism, and Living Systems.**

The atmosphere is: Stone, Paper, Ink, Signal, Film, Blueprint.

### The 90 / 9 / 1 Rule
- **90% Calm**: Expansive negative space, structural typography, soft architectural background tones (paper/stone).
- **9% Motion**: Fluid, intentional interactions. Smooth progressive disclosure, gentle fades, parallax on architectural imagery.
- **1% "What the hell was that?"**: A sudden, slightly strange interaction or surreal micro-animation that breaks the grid—like a bounding-box from `saartheye-ai` briefly analyzing the user's cursor, or a film-burn glitch transitioning between timeline phases.

## Palette Evaluation & Selection
We evaluated cobalt, ultramarine, oxide/rust, muted violet, and acid lime based on personality, emotional range, and technical credibility.

**Selection:**
- **Primary Tone: Oxide/Rust**. It is warm, human, rooted in the physical world (film, earth, architecture), and highly readable against warm whites. It bridges his creative past with his engineering present without feeling like generic SaaS.
- **Secondary Accent: Ultramarine**. A piercing, highly technical blue. It acts as the "Signal." Used extremely sparingly (the 1%), it represents his AI/tech interventions breaking through the analog Rust/Paper environment.

## 1. Grid System
- **Architectural 12-Column Grid**: But utilized asymmetrically. 
- Content often spans columns 3 to 9, leaving massive gutters (the 90% calm).
- **Baseline Grid**: Strictly adhered to for typography to maintain an editorial, print-like rhythm.

## 2. Border/Rule Language
- **Hairlines**: Extremely thin, 1px rules (in Oxide or dark ink) used to separate sections, reminiscent of architectural blueprints or editorial column rules.
- **No Boxes**: We avoid enclosing content in heavy rounded cards. Information sits directly on the canvas, structured by proximity and hairlines.

## 3. Image Treatment & Dither/Grain
- **Film & Blueprint**: Images are treated as environmental materials. Default state is often slightly desaturated or treated with a subtle stochastic grain (noise) to feel like film stock.
- **Dither**: Used for technical/UI experiments to give a retro-futuristic, "signal" vibe.
- **Hover States**: Hovering over a project image might flash an Ultramarine duotone or trigger a slight filmic grain shift (the 9% motion).

## 4. Icon Language
- **Minimalist/Architectural**: Sharp, un-rounded, 1px stroke icons. Resembling schematic diagrams or blueprint symbols rather than bubbly web icons.
- **Absence over Presence**: Icons are only used when absolutely necessary (e.g., a simple arrow for external links).

## 5. Buttons & Navigation
- **Buttons**: Flat, sharp corners (no rounded pills). Oxide borders with transparent backgrounds. On hover, the background fills with Oxide, text becomes Paper.
- **Navigation**: Hidden or ambient. A sticky, vertical mini-map or dot indicator on the edge of the screen tracking the 11 scenes. No traditional top-bar navigation.

## 6. Content Density Rules
- **Typography Density**: High in specific zones (e.g., reading an essay excerpt), but the zone itself is surrounded by massive negative space.
- **No Walls of Text**: Progressive disclosure means the user opts-in to dense information (Depth 3).

## 7. Mobile Adaptation
- **Vertical Flow**: The asymmetrical grid stacks linearly.
- **Hairline Rules**: Become the primary structural element to separate content chunks on a narrow screen.
- **Bottom-Sheet Reveal**: Depth 3 (Deep Dive) content slides up as a bottom sheet over the main timeline, rather than navigating to a new page.
