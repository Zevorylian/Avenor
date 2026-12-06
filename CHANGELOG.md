# Changelog

## 7 December 2026, light palette

The site is light now: warm paper, sage accent, terracotta focus.

| Role | HEX | RGB | HSL |
|---|---|---|---|
| Background | `#F4F1E9` | 244,241,233 | 43°,31%,94% |
| Surface | `#FFFFFF` | 255,255,255 | 0°,0%,100% |
| Primary text | `#20251F` | 32,37,31 | 111°,9%,13% |
| Secondary text | `#60665D` | 96,102,93 | 96°,5%,38% |
| Accent | `#63745B` | 99,116,91 | 96°,12%,41% |
| Accent hover | `#4F6048` | 79,96,72 | 106°,14%,33% |
| Border | `#D9D3C6` | 217,211,198 | 42°,20%,81% |
| Second accent | `#B46C48` | 180,108,72 | 21°,43%,49% |

- the button is the sage with white on it, 5.0:1; links use the darker sage at
  6.0:1, because the mid sage on paper is 4.45:1 and would fail for text
- terracotta carries the focus ring only
- the flame mark is an ivory tile, so it takes a 1px border to separate from the
  paper
- share card, theme-color and color-scheme all switched to light

## 7 December 2026, fork section moved up

Measured every page for code versus prose. Only one page carries code blocks at
all: the self-hosting page, with two blocks and 214 words of code against 1,235
words of prose, 14.8% of the page.

The problem was position, not size. The "Make it yours" section sat at 81% of a
7,961px page, so the prompt was effectively hidden.

- moved directly after Install, before Configuration: now 16% down the page, about
  1,300px, visible after one scroll
- section order is now Requirements, Install, Make it yours, Configuration,
  Providers, Platforms, Security, Runtime architecture, Deployment, Storage,
  Health, Troubleshooting, What you take on, Licence
- the prompt block renders 1,090 characters with a working Copy control

## 7 December 2026, duplicate removed

Measured every page against every other page, main content only, and looked at
all of them rendered.

- `docs.html` repeated the setup content that `self-hosted.html` already had:
  36.4% word overlap, the highest pair on the site. It also repeated the
  commands table from `hosted.html`.
- Its three unique sections moved to `self-hosted.html`: providers and the model
  chain, the Telegram and Discord specifics, and the security rules.
- `docs.html` deleted. The site is 10 pages, not 11.
- Navigation drops to four items: Features, Hosted, Self-hosting, FAQ.
- `/docs` and `/docs.html` now 301 to `/self-hosted`, so old links keep working.
- Sitemap and footer updated to match.

No page pair now overlaps by more than 36%, and that pair is now one page.

## 7 December 2026, build stamp

A deployed copy can now say which build it is, without opening developer tools.

- every page carries a comment directly under `<head>`: `<!-- build: ... -->`
- `version.txt` at the site root carries the same id
- if the two do not match, or the file is missing, the deployment is not the one
  in this repository

## 7 December 2026, audit pass

Line-by-line pass over every file.

- Terminology: the navigation item said "Self-hosted" while the page, its title
  and the footer said "Self-hosting". All 28 label occurrences now read
  "Self-hosting"; "self-hosted" stays only as an adjective for a deployment.
- Checked and found clean: no duplicate ids, no duplicate class attributes, no
  broken anchors, no empty hrefs, no buttons without a type, no images without
  alt, no repeated properties inside a CSS rule, no unused classes beyond the
  two false positives, no stale references to removed pages.
- CSS selectors that appear twice are the base rule plus its media-query
  override; that is intended, not duplication.

## 7 December 2026, fork workflow

- Self-hosting page gains a "Make it yours" section: fork the repository, fill
  in a prompt, paste it into any AI, and it edits your fork rather than the
  original.
- The prompt is a copyable block of about 1,090 characters. It tells the AI to
  read the repository first, to propose changes before writing, to keep the MIT
  licence and the original copyright line, to rename only user-facing text, and
  not to rename files, environment variables or JSON keys.
- A warning block states the licence position plainly: MIT lets you use, change
  and sell the code, but the notice has to travel with it.

## 7 December 2026, second pass

Line-by-line pass over the code and the copy.

- Page titles now start with the brand: the home page is simply `Avenor`, the
  rest read `Avenor · Features`, `Avenor · Self-hosting`, and so on.
- Removed four CSS rules nothing used: `.label`, `.sr-only`, `.wrap--reading`,
  `.code .c`.
- Removed the unused `--danger` role. The raised surfaces were defined but never
  used, so section bands now sit on `--surface-2`, the code bar on `--surface-3`,
  and notices on `--accent-soft`.
- Two sentences were repeated word for word on different pages; both reworded.
- Ramp and spacing steps that no component references are kept on purpose: they
  are the documented palette, not dead code.

## 7 December 2026

- Brand mark replaced with the supplied artwork: ivory `#F7F3E8` tile, flat
  black `#0B0B0E` flame, eyes and smile cut out in ivory. The purple gradient
  mark is gone.
- Favicon, 192 and 512 icons, apple touch icon and the share card regenerated
  from the new mark.
- The hero mark reduced to 84–124px so it supports the headline instead of
  competing with it; the mark takes the system's 4px and 8px radii.
- Fixed the share card: its font path was relative to the wrong folder, so the
  card was rendering in a fallback serif instead of Instrument Sans.

## 6 December 2026, late night

Looked at full-page screenshots instead of only measuring. Four things made the
site feel flat:

- the hero had no visual anchor, so the right half of a 1440 screen was empty
- every section used the same background, so the page read as one grey wall
- section headings were 27px against a 58px hero, so they did not read as landmarks
- the features page was a 4,000px single column of identical definition lists

Changes:

- hero is a two-column grid with the flame mark at the right edge; the text keeps
  a 46-character measure instead of 38
- alternate sections use the raised surface as a band, breaking the wall
- section headings raised to `clamp(1.5rem, 2.6vw, 2rem)`
- section padding reduced; the page was airy-empty rather than spacious
- feature lists run in two columns above 860px, halving the scroll

## 6 December 2026, night

- Fixed the page container. `.wrap.col` was capping the container itself at the
  reading width, so every page floated as a 640px strip in the middle of a
  laptop or desktop screen. The container now stays wide and the text column is
  capped and centred inside it.
- Added a large-screen tier: at 1440px the column is 700px, at 1760px it is
  760px with a 1280px container and larger type, so a 1920 or 2560 screen does
  not show a narrow column with empty space on both sides.
- Documentation sidebar now collapses at 900px instead of 1024px, so a 1024
  laptop keeps the sidebar.
- Verified 11 pages at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920.

## 6 December 2026, late

- Colour system rebuilt on the supplied palette: `#0C1017` page, `#111722` and
  `#151E2A` surfaces, `#F2F4F8` text, `#B68CFF` accent, `#E8EDF4` action.
  Thirteen neutral steps and eleven brand steps, semantic roles on top.
- Fixed 50 elements that carried two `class` attributes. The markup is valid again.
- Verified 11 pages at nine widths from 320px to 1920px with no horizontal overflow.
- `DESIGN.md` rewritten with the final HEX values, ramps, roles, type scale,
  layout widths, motion and the list of patterns this site does not use.

## 6 December 2026

- Six new pages: hosted, self-hosted, documentation, FAQ, contact, changelog.
- Navigation now covers product and developer routes; footer has four groups.
- Design tokens expanded: surfaces, states, radii, spacing, motion, breakpoints.
- New components: status chips, notices, steps, code blocks with copy controls,
  tables in scroll containers, documentation sidebar.
- Documentation page uses a sidebar layout; marketing and legal pages keep a
  single reading column.
- Every inline style replaced with a utility class, so the Content-Security-Policy
  no longer blocks layout.
- Grid children given `min-width: 0`; a long code line was widening the page at 320px.
- Privacy and terms tables wrapped in scroll containers.
- Touch targets raised to 44px across navigation, footer and controls.

## 5 December 2026

- Palette taken from the bot's own mark.
- Template patterns removed: eyebrow labels, three-column card rows, numbered markers.
- Netlify configuration, redirects, robots and sitemap restored.
