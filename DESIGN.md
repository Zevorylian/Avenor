# Avenor — design rules

Read this before changing a page. The point is to stop the site drifting back to
the average of the internet.

## Art direction

Paper-like, calm, editorial, technically credible. One typeface, one accent, two
radii, hairline rules instead of shadows. Nothing glows, nothing floats, nothing
gradients except the flame mark itself.

## Colour

Light, warm, paper-like. Three layers: core ramps, semantic roles, components.
A component never names a hex.

### Semantic roles

| Role | HEX | RGB | HSL | Used for |
|---|---|---|---|---|
| `--bg` | `#F4F1E9` | 244,241,233 | 43°,31%,94% | Page |
| `--surface` | `#FFFFFF` | 255,255,255 | 0°,0%,100% | Cards, code, tables |
| `--surface-2` | `#FBF9F4` | 251,249,244 | 40°,50%,97% | Section bands, table head |
| `--surface-3` | `#F0F3ED` | 240,243,237 | 90°,20%,94% | Inline code, notices |
| `--text` | `#20251F` | 32,37,31 | 111°,9%,13% | Body and headings |
| `--text-soft` | `#3A4038` | 58,64,56 | 100°,7%,24% | Secondary copy |
| `--text-muted` | `#60665D` | 96,102,93 | 96°,5%,38% | Meta, captions |
| `--action-bg` | `#63745B` | 99,116,91 | 96°,12%,41% | Primary button fill |
| `--action-text` | `#FFFFFF` | 255,255,255 | 0°,0%,100% | Text on the button |
| `--action-bg-hover` | `#4F6048` | 79,96,72 | 106°,14%,33% | Button hover |
| `--accent` | `#63745B` | 99,116,91 | 96°,12%,41% | Rules, markers |
| `--accent-text` | `#4F6048` | 79,96,72 | 106°,14%,33% | Links |
| `--accent-soft` | `#F0F3ED` | 240,243,237 | 90°,20%,94% | Notice wash |
| `--focus` | `#B46C48` | 180,108,72 | 21°,43%,49% | Focus ring, second accent |
| `--line` | `#D9D3C6` | 217,211,198 | 42°,20%,81% | Borders |
| `--line-soft` | `#E3DED1` | 227,222,209 | 43°,24%,85% | Subtle rules |

### Ramps

| Step | Warm neutral | Sage |
|---|---|---|
| 50 | `#FBF9F4` | `#F0F3ED` |
| 100 | `#F4F1E9` | `#E2E8DC` |
| 200 | `#EDE9DE` | `#C8D2C0` |
| 300 | `#E3DED1` | `#A9B79F` |
| 400 | `#D9D3C6` | `#84957A` |
| 500 | `#B9B3A5` | `#63745B` |
| 600 | `#8F8A7D` | `#4F6048` |
| 700 | `#60665D` | `#3E4C38` |
| 800 | `#3A4038` | `#2C3627` |
| 900 | `#20251F` | `#1B2118` |
| 950 | `#141813` | — |

Terracotta `#B46C48` is the second accent, used for the focus ring only.

### Measured contrast

| Pair | Ratio |
|---|---|
| Text on page | 13.8:1 |
| Text on surface | 15.6:1 |
| Secondary on page | 5.2:1 |
| Link on page | 6.0:1 |
| White on the button | 5.0:1 |
| Focus ring on page | 3.6:1 (UI element, not text) |

The mid sage on the page is 4.45:1, so it is never used for body text: links take
the darker step.

## Typography

One family, Instrument Sans, 400 to 700, self-hosted, latin subset.

| Role | Size | Line height |
|---|---|---|
| Hero display | `clamp(2.3rem, 5.4vw, 3.6rem)` | 1.02 |
| Page title | `clamp(1.9rem, 4.2vw, 2.7rem)` | 1.06 |
| Section heading | `clamp(1.35rem, 2.4vw, 1.7rem)` | 1.15 |
| Sub-heading | `1.0625rem` | 1.3 |
| Body | `1.0625rem` | 1.55 |
| Small | `0.9375rem` | 1.5 |
| Meta | `0.8125rem` | 1.45 |
| Label | `0.75rem`, uppercase, `0.08em` | 1.4 |
| Code | `0.8125rem` mono | 1.75 |

Reading width 68 characters for prose, 38 for a hero lede.

## Layout

| Token | Value | Use |
|---|---|---|
| `--w-wide` | 1120px | Marketing shell |
| `--w-content` | 760px | Standard content |
| `--w-reading` | 640px | Single-column pages |
| `--w-docs` | 1080px | Documentation shell |
| `--gut` | `clamp(1.25rem, 5vw, 3rem)` | Page gutters |
| `--nav-h` | 62px | Navigation height |

Section padding is not uniform: `.tight` for small blocks, default for most,
larger blocks for statements. Equal padding everywhere flattens a page.

## Shape

Two radii only: `--r-sm` 4px for controls, `--r-md` 8px for containers. No pills.

## Status

A condition is text: `<span class="cond">needs a key</span>`, which renders as
`(needs a key)` in muted small type. No coloured chip, no dot, no badge. If the
default state is "works", say nothing.

## Motion

Two durations, one easing: `--dur-fast` 0.12s for press feedback, `--dur` 0.18s
for colour and border. Nothing animates on scroll. `prefers-reduced-motion`
removes all of it.

## Never

- A dark page. This is a light site.
- Coloured status pills or badges.
- A dot after the wordmark.
- Gradients, glows, glass, neon borders.
- Three equal cards in a row.
- An uppercase label above every heading.
- Numbered markers on things that are not steps.
- Inline `style` attributes: the CSP blocks them.
- A second accent colour.
- Emoji as icons.

## Always

- One `h1` per page, no skipped heading levels.
- 44px touch targets on navigation, footer and controls.
- Focus ring visible on every interactive element.
- `prefers-reduced-motion` respected.
- Reflow at 320px with no horizontal scroll.
- Copy that names the job, not the category.
