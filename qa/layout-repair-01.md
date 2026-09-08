# Layout Repair 01: CSS Flex Cross-Axis Collapse

## 1. Root Cause

The entire portfolio collapsed into an absurdly narrow column floating in massive whitespace because of a lethal interaction between Flexbox defaults and auto-margins.

Specifically:
- `.scene` is defined as `display: flex; flex-direction: column;`
- `.container` acts as a flex child inside `.scene`.
- `.container` was defined with `max-width: 1440px; margin: 0 auto;` but **lacked** an explicit `width: 100%;`.

**Why the browser rendered it this way:**
In CSS Flexbox (when `flex-direction: column`), the cross-axis is horizontal. By default, flex items stretch horizontally (`align-items: stretch`) to fill the container. **However**, the CSS spec dictates that if a flex item has `margin: auto` on the cross-axis, the margins absorb all available extra space. This forcibly disables the `stretch` behavior, causing the flex item to shrink-wrap precisely to its intrinsic content width. 

Because the content within `.grid-12` was mostly text and flexible wrappers without hard pixel widths, the `.container` collapsed to the minimum possible text width. The 12-column CSS Grid then obediently divided that microscopic sliver of space into 12 even smaller columns. When we declared `gridColumn: "4 / 10"`, it was spanning 6 microscopic columns, resulting in the "tiny column" phenomenon.

## 2. Exact Fix

Added one line to `app/globals.css`:
```css
.container {
  width: 100%; /* forces expansion despite margin: auto in flex column */
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 var(--space-sm);
}
```

## 3. Affected Components

This single line structurally restores **every single scene** across the entire project that relies on `.container` and `.grid-12`, including:
- `ARRIVE` (Typography alignment)
- `WHO` (Editorial text vs Image spread)
- `JOURNEY` (Timeline spacing)
- `PROCESS` (Workflow diagram width)
- `WRITE` (Split columns)
- `CREATE` (Film strip container boundaries)
- `EVERYTHING` (Archive grid span)

## 4. Desktop Result

With `width: 100%` restored, the `.container` now honors the `max-width: 1440px` ceiling. 
- Desktop compositions will now fill 1440px safely.
- The 12-column grid will calculate fractions (`1fr`) based on the full 1440px (or the viewport width, whichever is smaller).
- Meaningful whitespace and typography scales are structurally restored to their intended cinematic proportions.

## 5. Mobile Result

Mobile functionality remains exactly as intended. Because mobile screens are inherently smaller than `1440px`, the `.container` simply spans `100%` of the mobile viewport width minus the CSS variable `--space-sm` padding.

## 6. Remaining Issues

- *Screenshots pending*: The automated browser agent is still encountering the Azure CDN `404` error for the Playwright driver. Screenshots of 1440x900 and 390x844 must be verified manually by the user to absolutely guarantee there are no lingering horizontal overflows caused by the restoration of full width.
