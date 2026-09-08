# Design Tokens

These tokens implement the Oxide + Ultramarine aesthetic over a Paper/Stone foundation.

## Color Palette

### Base (The Canvas: Paper & Stone)
- `--color-bg-paper`: `#F7F5F0` (Warm, natural off-white, easy on the eyes for reading essays)
- `--color-bg-stone`: `#EBE8E1` (Slightly darker, used for subtle depth or inactive panes)
- `--color-bg-ink`: `#1A1918` (Off-black, used for primary typography and architectural hairlines)
- `--color-bg-graphite`: `#4A4845` (Secondary text, metadata, quiet details)

### Primary Accent (The Human/Film Element)
- `--color-oxide-base`: `#B84A33` (Rust/Oxide. Warm, historic, passionate)
- `--color-oxide-light`: `#D9735C` (Hover states)
- `--color-oxide-faded`: `#B84A3320` (15% opacity, used for highlights or subtle active states)

### Secondary Accent (The Signal/Tech Element)
- `--color-ultra-base`: `#1D4ED8` (Piercing, technical Ultramarine blue)
- `--color-ultra-flash`: `#3B82F6` (Electric, used for the 1% surreal moments)

## Spacing (The 90% Calm)
Based on a 4px/8px baseline rhythm, but dramatically scaled for architectural negative space.
- `--space-3xs`: `4px`
- `--space-2xs`: `8px`
- `--space-xs`: `16px`
- `--space-sm`: `24px`
- `--space-md`: `48px`
- `--space-lg`: `96px` (Default section gap)
- `--space-xl`: `160px` (Major scene transitions)
- `--space-2xl`: `240px` (Monumental spacing)

## Borders & Rules (Blueprint Language)
- `--border-hairline`: `1px solid var(--color-bg-ink)`
- `--border-hairline-oxide`: `1px solid var(--color-oxide-base)`
- `--border-hairline-faded`: `1px solid rgba(26, 25, 24, 0.15)`
- `--radius-zero`: `0px` (Strictly no rounded corners to maintain architectural/brutalist feel)

## Shadows & Elevations (Flat Depth)
We avoid soft drop-shadows (no generic SaaS look). Depth is achieved through hairlines and solid offset blocks.
- `--shadow-offset`: `4px 4px 0px var(--color-bg-ink)`
- `--shadow-offset-oxide`: `4px 4px 0px var(--color-oxide-base)`

## Animation Timings (The 9% Motion)
- `--transition-fast`: `150ms cubic-bezier(0.16, 1, 0.3, 1)` (UI feedback)
- `--transition-smooth`: `400ms cubic-bezier(0.65, 0, 0.35, 1)` (Pane sliding, expanding)
- `--transition-cinematic`: `800ms cubic-bezier(0.22, 1, 0.36, 1)` (Scene transitions, image un-blurring)
