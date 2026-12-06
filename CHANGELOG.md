# Changelog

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
