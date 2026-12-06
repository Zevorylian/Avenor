# Avenor — design rules

Read this before changing a page. The point is to stop the site drifting back to
the average of the internet.

## Colour

Three layers. A component never names a hex.

1. **Core ramps** in `:root` — twelve neutral steps (`--n950` … `--n50`) and ten
   brand steps (`--b900` … `--b50`).
2. **Semantic roles** — `--bg`, `--surface`, `--text`, `--text-muted`,
   `--action-bg`, `--accent`, `--line`. Roles point at ramp steps.
3. **Components** use roles only.

| Role | Value | Used for |
|---|---|---|
| `--bg` | `--n900` `#0e1116` | Page |
| `--surface` | `--n850` `#131820` | Code blocks, table headers |
| `--text` | `--n100` `#e2e6ee` | Body |
| `--text-soft` | `--n200` `#c2c8d4` | Secondary copy |
| `--text-muted` | `--n300` `#98a0b0` | Meta, captions |
| `--action-bg` | `--n100` `#e2e6ee` | Primary button fill |
| `--action-text` | `--n950` `#0a0c10` | Text on the button |
| `--accent` | `--b400` `#b06bf7` | Focus ring, active rule |
| `--accent-text` | `--b300` `#c68cfa` | Links |

**The accent is not a button colour.** The primary action is a light surface with
dark text. Purple appears in the mark, in links, in the focus ring, and in one
thin rule per screen. That is the whole budget.

Measured contrast: text 15.1:1, soft 11.3:1, muted 7.2:1, button text 15.7:1,
link 7.7:1, focus 5.7:1. All pass WCAG 2.2 AA.

## Typography

One family, Instrument Sans, 400 to 700, self-hosted, latin subset.

| Role | Size |
|---|---|
| Display (home `h1`) | `clamp(2.3rem, 5.4vw, 3.6rem)` |
| Page title | `clamp(1.9rem, 4.2vw, 2.7rem)` |
| Section heading | `clamp(1.35rem, 2.4vw, 1.7rem)` |
| Sub-heading | `1.0625rem` |
| Body | `1.0625rem` |
| Small | `0.9375rem` |
| Meta | `0.8125rem` |
| Label | `0.75rem`, uppercase, tracked |

## Layout

- Marketing and legal: one reading column, `640px`, left aligned, never centred.
- Documentation: `210px` sidebar plus content, collapses to one column at `1024px`.
- Wide container `1120px`, gutter `clamp(1.25rem, 5vw, 3rem)`.
- Section padding varies: `tight` for small blocks, default in between, larger for
  statements. Equal padding everywhere flattens the page.

## Shape

Two radii only: `--r-sm` 4px for controls and inputs, `--r-md` 8px for containers.
No pills. No 24px on everything.

## Status

A condition is text: `<span class="cond">needs a key</span>`, which renders as
`(needs a key)` in muted small type. No coloured chip, no dot, no badge. If the
default state is "works", say nothing.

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
