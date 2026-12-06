# Changelog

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
