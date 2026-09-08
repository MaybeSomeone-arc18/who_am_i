# Global Composition Review 02

## Development Artifact Identification
The recurring red "1 Issue" badge visible during local development is a **Next.js Dev Overlay**. Specifically, it is surfacing ESLint warnings (most likely the `@next/next/no-img-element` rule, triggered by our usage of raw `<img />` tags for layout stability rather than the heavy Next.js `<Image />` component). This is strictly a development environment artifact and will not be rendered in the production build. No architectural changes were made to hide it, as it is working exactly as intended by the framework.

## Scale Correction
In reviewing the global layout, the later scenes (`WRITE`, `CREATE`, `EVERYTHING`, `CONNECT`) suffered from "accidental narrowness." They were using standard `<h2>` tags over paragraphs, resembling a word document instead of a spatial environment.

The following corrections were applied to establish a dominant visual hierarchy for each remaining scene without altering the information architecture:

### 05 WRITE
- **Dominant Object:** The typographic layout. 
- **Correction:** The `WRITE` title was scaled up massively (`clamp(5rem, 12vw, 10rem)`) and locked into a structural bounding box acting as the scene's anchor. The sub-columns (`MEDIUM`, `DEV.TO`) now feel like they are placed *inside* this larger typographic environment.

### 06 CREATE
- **Dominant Object:** The horizontal film strip.
- **Correction:** The film strip now visually breaks the container, bleeding completely off the edge of the screen (`100vw`). The title was scaled up monumentally. The scene now feels like an interactive gallery rather than a narrow list.

### 07 EVERYTHING
- **Dominant Object:** The dense Archive Table.
- **Correction:** Replaced the generic "Everything" heading with a massive `ARCHIVE` anchor, visually pinning the dense data table underneath it.

### 08 CONNECT
- **Dominant Object:** The Form Interface.
- **Correction:** Split the viewport gracefully. The title was changed from a simple `<h2>Signal</h2>` to a monumental `INITIATE` structural block. The form sits heavily on the right side of the screen, acting as the primary interactive element rather than a small generic input box.

## Validation
- The entire page now follows the global rule: *A scene may be minimal, but it must never feel accidentally small.*
- `lint`, `tsc`, and `build` completed successfully with 0 errors.
