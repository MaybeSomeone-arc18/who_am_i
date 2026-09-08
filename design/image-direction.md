# Image & Media Direction

The photography, videos, and UI snippets reflect his background in filmmaking and transition to tech. We use imagery as "environmental material" rather than standard portfolio thumbnails.

## 1. Aesthetic: Surreal Editorial
- **Monumental Scale**: When an image is shown, it commands the space. It spans wide columns or sits isolated in a sea of negative space.
- **No Stock UI Mockups**: Avoid generic angled iPhones or isometric laptop frames. Software (`saartheye-ai`, `fac-Check.ai`) is shown via raw, edge-to-edge screenshots, technical diagrams, or high-contrast terminal captures.

## 2. Treatment: Grain, Film, and Dither
To bridge the visual arts (film) with computer science (signals):
- **Base Grain**: A very subtle stochastic CSS noise overlay (`opacity: 0.03`) is applied to the entire viewport to give the site a tactile, paper/film quality.
- **Image Desaturation**: Photographs and videos are slightly desaturated (-20%) to match the calm Oxide/Paper palette.
- **Technical Dither**: When displaying technical processes (e.g., the 32 failed terminal logs), the images can be run through a 1-bit or 2-bit Bayer dither filter via CSS/Canvas, rendering them entirely in `--color-bg-ink` and `--color-bg-paper`. This gives a raw, blueprint, early-computing aesthetic.

## 3. The 1% Surreal Interactions
Images don't just sit there. They react subtly:
- **Hover on Code**: Hovering over a technical project image might trigger a quick flash of the `--color-ultra-base` (Ultramarine), like a system signal or an AI bounding box briefly drawing itself over the image.
- **Hover on Creative/Film**: Hovering over his Excalidraw storyboards or photography triggers a subtle film-burn or exposure shift, warming the image with `--color-oxide-base`.

## 4. Video Usage
- **Muted, Looping, Embedded**: Short video snippets (e.g., `Cinematic Video Generation.mp4` or a UI walkthrough of `taskflow-ai`) play silently in the background of their respective nodes.
- **UI Treatment**: Videos do not have playbars or generic YouTube/Vimeo wrappers. They are treated like living photographs.

## 5. Architectural Framing
- Images are never cropped into circles or rounded rectangles.
- They are framed by the `--border-hairline` grid, resembling print layouts, blueprints, or physical exhibition galleries.
- Captions and metadata (Exif data, commit hashes, dates) run vertically alongside the image in a tiny monospace font, adding to the technical/editorial feel.
