# Avenor — design rules

Read this before changing a page. The point is to stop the site drifting back to
the average of the internet.

## Art direction

Premium, calm, editorial, technically credible. One typeface, one accent, two
radii, hairline rules instead of shadows. Nothing glows, nothing floats, nothing
gradients except the flame mark itself.

## Colour

Three layers. A component never names a hex.

1. **Core ramps** in `:root` — thirteen neutral steps (`--n950` … `--n50`) and
   eleven brand steps (`--b950` … `--b50`).
2. **Semantic roles** — `--bg`, `--surface`, `--text`, `--action-bg`, `--accent`,
   `--line`. Roles point at ramp steps.
3. **Components** use roles only.

### Semantic roles

| Role | HEX | Ramp | Used for |
|---|---|---|---|
| `--bg` | `#0C1017` | n900 | Page |
| `--surface` | `#111722` | n850 | Code blocks, table headers |
| `--surface-2` | `#151E2A` | n800 | Raised blocks |
| `--surface-3` | `#1C2735` | n750 | Highest surface |
| `--text` | `#F2F4F8` | n50 | Body and headings |
| `--text-soft` | `#BEC7D3` | n200 | Secondary copy |
| `--text-muted` | `#8F9BAE` | n300 | Meta, captions |
| `--action-bg` | `#E8EDF4` | — | Primary button fill |
| `--action-text` | `#10151D` | — | Text on the button |
| `--accent` | `#B68CFF` | b400 | Active rule, markers |
| `--accent-text` | `#C9ACFF` | b300 | Links, hover |
| `--accent-soft` | `#251D38` | b950 | Selection wash |
| `--focus` | `#C9ACFF` | b300 | Focus ring |
| `--line` | `#303B4B` | n600 | Primary border |
| `--line-soft` | `#222C39` | n700 | Subtle border |
| `--ok` | `#83CDA7` | — | Success text only |
| `--warn` | `#E7BD7A` | — | Warning text only |
| `--danger` | `#ED9298` | — | Error text only |

### Ramps

| Step | Neutral | Brand |
|---|---|---|
| 950 | `#080B10` | `#251D38` |
| 900 | `#0C1017` | `#3D1C78` |
| 850 | `#111722` | `#562AA8` |
| 800 | `#151E2A` | `#6E3ACC` |
| 750 | `#1C2735` | `#8650E8` |
| 700 | `#222C39` | `#9E6BFA` |
| 600 | `#303B4B` | `#B68CFF` |
| 500 | `#4A5666` | `#C9ACFF` |
| 400 | `#6B7688` | `#DCC9FF` |
| 300 | `#8F9BAE` | `#EADFFF` |
| 200 | `#BEC7D3` | `#F5EFFF` |
| 100 | `#DDE3EB` | — |
| 50 | `#F2F4F8` | — |

**The accent is not a button colour.** The primary action is a light surface with
dark text. Purple appears in the mark, in links, in the focus ring, and in one
thin rule per screen.

### Measured contrast

| Pair | Ratio |
|---|---|
| Text on page | 17.3:1 |
| Secondary on page | 11.2:1 |
| Muted on page | 6.8:1 |
| Muted on surface | 6.0:1 |
| Muted on raised surface | 5.4:1 |
| Button text on button | 15.6:1 |
| Link on page | 7.4:1 |
| Focus ring on page | 9.8:1 |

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

- Purple filled buttons.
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
