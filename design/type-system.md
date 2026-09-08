# Type System

The typography creates the structural tension of the site. It pairs an elegant, high-contrast Editorial Serif (his narrative/human side) with an ultra-precise Grotesque/Monospace (his engineering/tech side).

## Font Families

1. **Serif (Editorial & Narrative)**
   - *Role*: Used for large scene headers, personal essays, blockquotes, and moments of emotional resonance.
   - *Archetype*: `Newsreader`, `PP Editorial New`, or `Instrument Serif`.
   - *Characteristics*: High contrast, elegant, classic, warm.

2. **Sans-Serif / Grotesque (Structure & UI)**
   - *Role*: Used for body copy in technical sections, UI elements, taxonomy tags, and secondary headers.
   - *Archetype*: `Inter`, `Helvetica Neue`, `PP Mori`, or `Geist`.
   - *Characteristics*: Neutral, highly legible, calm, architectural.

3. **Monospace (Signal & Data)**
   - *Role*: Used for dates, metadata, terminal logs, code snippets, and structural annotations (e.g., grid coordinates).
   - *Archetype*: `JetBrains Mono`, `Space Mono`, or `Geist Mono`.
   - *Characteristics*: Technical, precise, rhythmic.

## Typography Hierarchy

### Level 1: Monumental Display (Serif)
- **Usage**: Scene intros (WHO, JOURNEY), major project titles.
- **Size**: `clamp(4rem, 8vw, 8rem)`
- **Line Height**: `0.9`
- **Weight**: Regular / Italic mix (e.g., "The Endings We *Never* Choose")
- **Color**: `--color-bg-ink`

### Level 2: Section / Sub-display (Sans-Serif)
- **Usage**: Structural headers, article titles in grids.
- **Size**: `clamp(2rem, 4vw, 3rem)`
- **Line Height**: `1.1`
- **Weight**: Medium
- **Color**: `--color-bg-ink`

### Level 3: Reading Body (Serif or Sans)
- **Usage**: Personal essays use Serif. Technical descriptions use Sans.
- **Size**: `1.125rem` (18px)
- **Line Height**: `1.6` (Highly readable, generous spacing)
- **Weight**: Regular
- **Color**: `--color-bg-ink`

### Level 4: Metadata & UI (Monospace)
- **Usage**: Dates, tags, "View Repo" links, image captions, depth indicators.
- **Size**: `0.75rem` (12px) - `0.875rem` (14px)
- **Line Height**: `1.4`
- **Letter Spacing**: `0.05em` (uppercase)
- **Weight**: Medium
- **Color**: `--color-bg-graphite` or `--color-oxide-base` for interactive states.

## Typographic Rules
- **No pure black**: Always use `--color-bg-ink` to reduce harsh contrast against the Paper background.
- **Ragged Right**: Text is generally left-aligned with a ragged right edge to maintain an organic, unforced editorial feel. Justified text is avoided to prevent rivers of white space.
- **Indentation over Spacing**: In long-form essays, use a traditional 2em first-line indent for new paragraphs instead of large vertical gaps, honoring the print editorial aesthetic.
