# UI Context — Design Language

## Theme

## Theme

Modern, playful yet highly structured educational platform aesthetic for B.Tech CSE students. Combines clean rounded surfaces (`rounded-2xl` / `rounded-3xl`), crisp dark outlines (`#151313`), vibrant warm accents (coral orange `#FF5734`, sun yellow `#FCCC42`, pastel lavender `#BE94F5`), and hand-drawn SVG doodle line art.

## Colors

All colors are extracted directly from `Reference_design/font&color.png` and `hero.png`:

| Role | CSS Variable | Value | Description |
|------|-------------|-------|-------------|
| Page background | `--bg-base` | `#F7F7F5` | Soft off-white / light cream canvas |
| Card background | `--bg-surface` | `#FFFFFF` | Clean white surface |
| Primary text & strokes | `--text-primary` | `#151313` | Deep Charcoal Black |
| Muted text | `--text-muted` | `#5A5A5A` | Medium dark neutral gray |
| Accent primary / CTA | `--accent-orange` | `#FF5734` | Coral Orange for primary CTA & highlights |
| Accent secondary | `--accent-purple` | `#BE94F5` | Soft Pastel Lavender for subject badges & cards |
| Accent tertiary | `--accent-yellow` | `#FCCC42` | Sun Yellow for ratings, badges & highlights |
| Dark surface | `--bg-dark` | `#151313` | Dark charcoal for active tabs & featured cards |

## Typography

| Role | Font | Variable | Weight scale |
|------|------|----------|-------------|
| Display Headings | **Kodchasan** (Google Font) | `--font-heading` | 600, 700 (Bold, Geometric Rounded) |
| Body & Navigation | **Kodchasan** / **Plus Jakarta Sans** | `--font-body` | 400, 500, 600 |
| Code / Subject Codes | **JetBrains Mono** | `--font-mono` | 400, 600 |

- Display headings: `font-family: 'Kodchasan', sans-serif; font-weight: 700;`
- Title highlights: Highlight specific words (e.g. "course", "top subjects") with `--accent-orange` (`#FF5734`).
- Body line length: 65–75ch max
- Use `text-wrap: balance` on h1–h3

## Border Radius & Strokes

| Context | Radius Value | Stroke / Border |
|---------|--------------|-----------------|
| Buttons / Pills | `9999px` (Full Pill) | 1.5px solid `#151313` or solid fill |
| Cards & Modals | `24px` (`rounded-3xl`) | 1.5px to 2px solid `#151313` |
| Image/Doodle Containers | `20px` (`rounded-2xl`) | None or 1.5px dark outline |

## Component Library & Doodle Selection

**Reference DESIGN.md for curated list:**
- **Astryx (Meta)** — production-grade primitives, tokens, layouts
- **Animata / Cult UI / Aceternity** — animated cards, tab switchers, floating pills
- **Rough Notation / Rough.js** — hand-drawn SVG annotations (circles, underlines, boxes around text)
- **Open Doodles / Blush / Storyset** — hand-drawn black stroke illustrations with solid fill accents

## Icons

Use **lucide-react** for UI icons (Download, Eye, PlayCircle, BookOpen, ChevronRight, Star, ExternalLink).

## Motion

- Entry animations: Motion (Framer Motion) with staggered children (`fade-up`, `scale-in`)
- SVG Path Animations: **Rough Notation** & **GSAP DrawSVG** for hand-drawn line animations
- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` (spring-like fluid response)
- Respect `@media (prefers-reduced-motion: reduce)`


## Design Token References

- Astryx Theme System: https://astryx.atmeta.com/docs/theme
- Astryx Color: https://astryx.atmeta.com/docs/color
- Astryx Typography: https://astryx.atmeta.com/docs/typography
- Astryx Spacing: https://astryx.atmeta.com/docs/spacing
- Astryx Motion: https://astryx.atmeta.com/docs/motion