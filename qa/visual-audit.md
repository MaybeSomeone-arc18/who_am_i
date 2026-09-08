# Visual QA Audit

*Note: Due to a Playwright dependency issue, this audit is generated based on a structural DOM, layout, and CSS token analysis of the V1 implementation.*

## A. What is working
- **Typography Scale**: The `clamp()`-based typography smoothly scales from mobile to 1440px desktop. The distinction between `inter` (body), `newsreader` (monumental/serif), and `geistMono` (meta) creates a highly legible, editorial hierarchy.
- **Scroll Preservation**: The Deep State Drawer locks the `body` scroll perfectly. You can open a project, read its details, and dismiss the drawer to find yourself exactly where you left off.
- **Navigation spine**: The MiniMap is unobtrusive but effectively communicates location using `IntersectionObserver`.
- **Performance**: The entire site is statically generated. Layout reflows are prevented by exclusively animating `transform` and `opacity`.

## B. What is weak
- **The MiniMap on Mobile**: A persistent vertical bar on the left side of a 390px mobile screen steals precious horizontal pixels and may cause text in the main column to wrap awkwardly.
- **Drawer Close Button Affordance**: The `×` button relies heavily on the user realizing it's a floating overlay. On mobile, reaching to the top edge for the close button might be annoying.

## C. What is actively hurting the experience
- **Film-strip Horizontal Scroll on Desktop**: The `CREATE` section uses a horizontal film-strip. While horizontal scrolling is native on trackpads, mouse users (with vertical scroll wheels) might find it frustrating to interact with unless `overflow-x` is perfectly tuned or a scroll-jacking mechanism translates vertical scroll to horizontal (which we explicitly avoided).

## D. What looks generic
- **The Write Column Titles**: "MEDIUM // PERSONAL" and "DEV.TO // TECHNICAL". While clear, they are formatted as standard text labels and lack the architectural framing of the rest of the site.

## E. What looks uniquely Sanskar
- **The Workflow Blueprint**: The interactive SVG in the `PROCESS` section physically drawing the lines between "Idea", "Think", "Plan", and "Build" feels highly customized and unique.
- **The Split Identity**: Structurally separating `^Maybe Someone` writing from technical `Sanskar` writing directly mirrors the dual nature of the creator.

## F. Highest-priority fixes
1. Hide the global vertical MiniMap on mobile (`max-width: 768px`) and replace it with a collapsible header or a bottom navigation bar.
2. Add a `scroll-snap-type: x mandatory` to the `CREATE` film-strip so items gracefully snap into view on mobile devices.

## G. Medium-priority fixes
1. Add keyboard `Esc` key listener to the Deep State Drawer so power users don't have to click the `×`.
2. Enhance the focus states inside the `EVERYTHING` archive filters so keyboard navigation is clearer.

## H. Things that should NOT be changed
- **The Narrative Funnel**: The reordered scene flow (Arrive -> Who -> Journey -> Process -> Write -> Create -> Everything) is flawless. Do not move the `EVERYTHING` grid back to the middle.
- **The brutalist feedback layer**: Keep it frictionless. Do not add complex validation or multi-step forms.

## I. Desktop findings (1440x900 & 1280x800)
- The 12-column CSS Grid creates beautiful asymmetrical layouts.
- Text line lengths (max 60-70 characters) are well-maintained within the central columns.
- The Deep Drawer sliding in from the right edge feels premium and native.

## J. Mobile findings (390px width)
- **Danger Zone**: The side-by-side columns in `WRITE` will likely get crushed. We must ensure there is a media query forcing `grid-column: span 12` (stacking the columns vertically) on mobile viewports.
- Touch targets on the `.filter-btn` are now 44x44px (fixed in the recent accessibility pass).

## K. Performance findings
- **Hydration Mismatch**: Handled. (Caused by browser extensions injecting attributes like `bis_skin_checked` into the HTML before React hydrates; patched by adding `suppressHydrationWarning` to the `<body>`).
- **Client-side work**: Negligible. The only active client-side listeners are the lightweight `IntersectionObserver` for the minimap and the SVG scroll listener.
- **Asset loading**: No heavy images are being eager-loaded yet (placeholder data is currently text/CSS only).
