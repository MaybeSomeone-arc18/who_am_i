# A Living Archive

This is not a conventional developer portfolio; it is a living record of becoming. It documents the cycles of exploring, building, creating, and restarting.

## Architectural Philosophy

The site is built on the core principle of **Density Management**:
> **MAIN SCROLL = CURATED. ARCHIVE = COMPLETE.**

The main temporal scroll is highly compressed, optimized to be completely scannable in under 90 seconds. It surfaces only the highest-signal events (1-2 canon milestones per year) and highly curated signals of writing and engineering. All deep, exhaustive historical data is preserved and accessible via interactive "Deep Drawers" and Gateway overlays.

### Sections
1. **ARRIVE**: The monumental introduction.
2. **WHO**: Editorial context.
3. **JOURNEY**: The highly curated temporal thread tracking major milestones by year.
4. **PROCESS**: The SVG blueprint of how work moves from idea to iteration.
5. **SELECTED SIGNALS**: A curated grid of recent writings and technical builds.
6. **EVERYTHING**: The gateway to the exhaustive data table.
7. **CONNECT**: Feedback form.

## Tech Stack
- **Framework:** Next.js (App Router)
- **Styling:** Vanilla CSS (Zero Tailwind/Bootstrap to ensure total control over typographic scale and whitespace)
- **Data Layer:** Local JSON schema (`/content/*.json`) parsed and grouped by custom utilities.

## Getting Started

First, install dependencies:
```bash
npm install
```

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Data Source
The portfolio's data (`content/projects.json`, `content/timeline.json`, etc.) was scraped and verified from actual GitHub repositories, Medium articles, DEV.to posts, and LinkedIn history. It does not invent narratives—it simply acts as an objective logbook of the work.
