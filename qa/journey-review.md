# JOURNEY Review 01: Evolution Timeline

## What Was Changed
The `JOURNEY` section was completely rewritten from a standard vertical list of chronological cards into an immersive, native-scrolling evolutionary timeline. 

- **Monumental Background Years:** Each year (`2022`, `2023`, `2024`, `2025`, `2026`) is now rendered as a massive, low-contrast (`opacity: 0.03`) structural element centered perfectly in the viewport.
- **Scroll Progression:** Used CSS `position: sticky` and React intersection logic to create a natural progression effect. As you scroll, the current year stays pinned and scales up. As you transition to the next year, the previous year is pushed upwards and fades out, mimicking physical movement through time without ever resorting to scroll-hijacking.
- **Content:** The timeline incorporates all key factual milestones from the research files:
  - The early creative focus (2022)
  - Kalvium Community (2023)
  - FADA & Azure Developer Community (2024)
  - SDG Olympiad & fac-Check.ai (2025)
  - The Hard Pivot & saartheye-ai (2026)
- **Subtle Architecture:** A subtle stone-colored architectural block sits firmly in the very back layer. It scales and drifts diagonally very slowly as you move through the years, representing the shifting structural foundation.

## Validation Results
- The composition completely eliminates the "résumé list" feel, replacing it with an atmospheric progression of roles.
- `lint`, `tsc`, and `build` completed successfully.

## Remaining Considerations
- On ultra-wide monitors, the `100vh` sticky wrapper will feel expansive. We constrained the foreground content max-width to `800px` so readability isn't compromised.
- No external heavy dependencies were added; the parallax uses native scroll listeners and CSS transforms for performance.
