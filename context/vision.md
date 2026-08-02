# Vision Analysis Protocol — How to Read Reference Design Images

This file defines **how an agent must investigate the images in `Reference_design/`** so that the extracted design is complete, accurate, and implementable. It is mandatory reading before any UI work. The final output of every analysis must be written into `context/ui-context.md` in the format defined at the bottom of this file.

---

## 1. How to View the Images (Tooling)

- Use a **vision-capable model/agent** to open the images. If you (the coding agent) cannot see images, delegate this task to one that can — never guess.
- Open at **full resolution**, not thumbnails. If the image is small or low-res, crop and zoom into regions (hero, nav, cards, footer) and read them separately.
- If text is blurry, zoom 200–400% to read font styles, sizes, and labels.
- Analyze **every image in the folder** — each one contains different information:
  - `hero.png` → homepage hero
  - `courses.png` → courses listing
  - `subjects.png` / `subjects1.png` → subjects pages (two views — compare them)
  - `font&color.png` → typography + palette (read this one FIRST, it defines the system)

---

## 2. First Pass — Global Scan (30 seconds per image)

Answer these before going deep:

1. **Page type** — hero, listing, detail, or component palette?
2. **Mood & style** — modern, playful, academic, premium, minimal, colorful?
3. **Layout skeleton** — is the content single-column, two-column, asymmetric, or bento?
4. **Viewport** — does this look like a desktop, laptop, or mobile screenshot?
5. **Light/dark** — light theme, dark theme, or mixed?
6. **Dominant visual element** — what draws the eye first, and why (size, color, position)?

---

## 3. Section-by-Section Decomposition

Divide the image into horizontal bands (top → bottom) and analyze each:

| Band | Typical contents | What to record |
|------|------------------|----------------|
| Header/Nav | Logo, links, CTA, search | Height, sticky?, background, link style, active state |
| Hero | Headline, subline, CTA, illustration | Layout direction (text left/image right?), background treatment |
| Content 1 | Cards/grids/features | Grid columns, card anatomy, gaps |
| Content 2 | Statistics, process, testimonials | Counts, style, separators |
| CTA band | Banner, buttons | Background color contrast, button style |
| Footer | Links, contact, social, Telegram ID | Column count, background, small print |

For **every band** record: background color, padding, and the vertical rhythm between bands.

---

## 4. Typography Hierarchy (from `font&color.png` + text in all images)

For each level, extract **exact** values:

| Level | Used for | Extract |
|-------|----------|---------|
| Display/H1 | Hero headline | font family, weight, size (px/clamp), line-height, letter-spacing, case, color |
| H2 | Section titles | same set |
| H3 | Card/subsection titles | same set |
| Body | Paragraphs | size, weight, line-height, color, max-width |
| Caption/small | Meta, tags, footer | size, weight, color, letter-spacing |
| Buttons/CTA | Labels | size, weight, case, letter-spacing |

Also note: **font family names** (serif/sans/display), whether numbers use tabular figures, and any bold/italic emphasis patterns.

---

## 5. Color Analysis

1. Extract **exact hex values** for every distinct color you can see
2. Assign each a **role**: page background, surface, primary accent, secondary accent, text-primary, text-muted, borders, state colors (success/error)
3. Note **gradients** — direction, start/end colors, stops
4. Note **shadows** — color, opacity, blur radius, offset (e.g., `0 10px 30px rgba(0,0,0,0.08)`)
5. Note **hover states** if visible (darker/lighter variants)
6. Contrast-check the text-on-background pairs (aim for WCAG AA: 4.5:1 body, 3:1 large text)

---

## 6. Geometry — Distances, Curves, Corners, Edges

**"Every corner, curve, edge" must be measured or estimated:**

- **Border radius** — for every rounded element: buttons, cards, inputs, badges, avatars, modals, doodles. State each separately (they differ!)
- **Spacing scale** — measure gaps between cards (grid gutter), padding inside cards, margin between heading and body text, vertical rhythm between sections
- **Alignment** — is the grid left-aligned, centered, or mixed? What content column width (e.g., 1200px / 12-col)?
- **Line/border widths** — 1px vs 2px separators, divider styles (solid/dashed/gradient)
- **Icon sizes** — small (16), medium (20/24), large (32/40)?
- **Button metrics** — height (e.g., 40/48/56px), horizontal padding, icon+label gap, corner style (pill vs 8px vs 12px)

---

## 7. Component Anatomy (identify and dissect each one)

For every component present, produce an anatomy breakdown:

- **Cards** — thumbnail/cover area, title placement, meta line, price/badge position, hover treatment, shadow, radius, padding, CTA button inside or not
- **Buttons** — variant list (primary/secondary/ghost/link), colors, radius, height, label case
- **Navigation** — links, active indicator (underline/pill/color), hamburger affordance
- **Badges/tags** — shape (pill/square), colors, size, placement (top-right corner?)
- **Illustrations & doodles** — SVG art style (flat, gradient, outline, isometric?), decorative shapes (blobs, stars, squiggles), where they float (behind text? corners?)
- **Animated elements** — anything that suggests motion (gradient meshes, floating elements, marquee), note the perceived animation and where it would trigger
- **Icons** — style (outline/filled), stroke width, library feel (lucide-like?)
- **Forms/inputs** — height, radius, border, focus state, placeholder text style

---

## 8. Responsive Inference (mobile / laptop / desktop)

The references show ONE viewport, but the design must work at all sizes. **Infer and record:**

1. **What the screenshot shows** — desktop, laptop, or mobile layout
2. **Desktop (≥1280px)** — multi-column grids, generous padding, horizontal nav
3. **Laptop (1024–1280px)** — grid columns that shrink (4 → 3), smaller hero type
4. **Tablet (768–1024px)** — 2-column cards, collapsed nav with hamburger
5. **Mobile (≤768px)** — single column, stacked sections, larger touch targets (≥44px), full-width CTAs, hamburger menu, hero stacks (image below text)
6. **Breakpoint hints** — where would grids collapse naturally? What type scale clamp ranges make sense?

Record your responsive plan as assumptions to be validated by the user.

---

## 9. Cross-Image Consistency

- Compare `subjects.png` vs `subjects1.png` — same design language or a different variant?
- Verify the palette in `font&color.png` matches the colors used in the page screenshots
- Note discrepancies and flag them as **open questions** (never silently pick one)

---

## 10. Output — Writing Findings to `context/ui-context.md`

After analysis, fill `context/ui-context.md` with this structure:

1. **Theme** — mood, light/dark, aesthetic direction (from Global Scan)
2. **Colors** — table of `--css-variable` | hex | role (from Color Analysis)
3. **Typography** — table per level: font, size, weight, line-height, letter-spacing (from Hierarchy)
4. **Spacing scale** — derived distances (4/8/12/16/24/32/48/64?)
5. **Border radius** — per context: buttons/cards/inputs/badges
6. **Layout patterns** — page shell, nav, hero structure, grid columns, content width
7. **Component notes** — anatomy of cards, buttons, badges, doodles, animated elements
8. **Responsive plan** — desktop/laptop/tablet/mobile behaviors
9. **Open questions** — anything ambiguous or unmeasurable

---

## 11. Analysis Checklist (every image, every time)

- [ ] Viewed at full resolution; zoomed into blurry regions
- [ ] Global scan recorded (mood, layout, viewport)
- [ ] Every section band decomposed top → bottom
- [ ] Typography levels H1–caption extracted with exact values
- [ ] Every color converted to hex and assigned a role
- [ ] Every corner/radius measured per element type
- [ ] Spacing between cards, sections, and elements recorded
- [ ] Button metrics (height, padding, radius, variants) recorded
- [ ] Cards, badges, icons, doodles, SVG art, animations identified and dissected
- [ ] Responsive plan inferred for mobile/tablet/laptop/desktop
- [ ] Cross-image consistency checked; discrepancies logged as open questions
- [ ] All findings written into `context/ui-context.md` in the output format
