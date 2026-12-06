# Changelog

Real history of this repository. Newest first.

## 2026-12-06

- **Design tokens and states.** Token block now carries state colours, a
  shape scale and a motion duration. Buttons, links and the brand mark have
  explicit `:active` states.
- **CSP compliance.** Every inline `style` attribute removed and replaced
  with a utility class, so the strict `style-src 'self'` policy in
  `netlify.toml` no longer blocks the layout.
- **320px reflow.** Privacy and Terms tables are wrapped in a scrollable
  container; both pages were overflowing at 320px.
- **Touch targets.** Brand, nav links and footer links now meet 44px.
- **Meta.** `og:locale`, `color-scheme`, `application-name`, and a more
  accurate `SoftwareApplication` block.
- **JavaScript.** Removed the copy-to-clipboard handler; there is no code
  block left on the site. The file is 29 lines and does two things.
- **Docs.** `README.md` rewritten, `CHANGELOG.md` added.

## 2026-12-05

- `c04771d` Netlify config, redirects, robots and sitemap restored after a
  copy step dropped them.
- `bac82a1` v6: one column, one mark, no install blocks.
- `9e2ce0f` v5: editorial layout, template patterns removed.
- `207cc24` v4: palette taken from the bot's own mark.
- `18bc61b` Redesign from scratch: four pages, no filler.
- `5959419` v2: demo tabs, comparison, cost, config builder.
- `ceaecbf` First version of the site.
