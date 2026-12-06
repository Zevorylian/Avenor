# Avenor — website

Static site for Avenor, the Telegram assistant. Plain HTML, CSS and JavaScript.
No build step, no framework, no dependencies.

## Pages

```
index.html        Home: what it is, the two routes, data handling
features.html     Capability inventory with status of each item
hosted.html       The hosted bot: start, inputs, commands, data path, availability
self-hosted.html  Requirements, config, deploy, storage, backup, security, licence
docs.html         Documentation: getting started, config, providers, platforms, troubleshooting
faq.html          Fifteen real questions
contact.html      Six support routes: general, bug, feature, privacy, security, abuse
changelog.html    Website changes from the repository history
privacy.html      Privacy policy, hosted and self-hosted
terms.html        Terms of service
404.html          Recovery links
```

## Deploy

Netlify → Import from GitHub → this repository.

- Build command: **empty**
- Publish directory: **`.`**

`netlify.toml` sets both. Every push to `main` redeploys.

## Link previews

When the site is shared, the card comes from the `og:` tags in each page. The
image URL is absolute and carries `?v=13`, so a platform that cached an older
card refetches it.

Three things have to be true, and all three are checked by the tool below:

1. The page answers `200` on the final URL, over https.
2. `og:image` is an absolute `https://` URL that returns an image under 600 KB,
   at least 300 px wide and no wider than 4:1. The card here is 1200x630 JPEG,
   about 36 KB.
3. The tags sit inside the first 300 KB of HTML. Here the head is about 3 KB.

```
node tools/check-preview.js https://your-domain/
```

Cached cards:

- Telegram: send the link to `@WebpageBot` and it re-reads the page.
- WhatsApp: no cache tool. Changing the `?v=` on the image URL is the only lever.
- GitHub repository preview: Settings, Social preview, upload
  `assets/img/icon-512.png`.

## Setting the domain

The pages ship with a placeholder, `https://avenor.netlify.app`. Once Netlify
gives you the real address:

```
./tools/set-domain.sh https://your-real-domain.netlify.app
```

That rewrites the canonical URL, `og:url`, `og:image`, the sitemap and
robots.txt together. Do not change one without the others; a mismatch is how
previews break.

## Quality checks run

```
node widths.js    # 11 pages × 9 widths, 320 to 1920, no horizontal overflow
node audit9.js    # landmarks, headings, targets, metadata, structured data, links
```

## Design rules

Read `DESIGN.md` before changing a page. Colour is layered: core ramps
(twelve neutral, ten brand) → semantic roles → components. A component never
names a hex. The primary action is a light surface, not a purple fill, and the
accent is limited to the mark, links, focus and one rule.

## Design tokens

Everything visual comes from the `:root` block in `assets/css/main.css`.

| Group | Tokens |
|---|---|
| Surfaces | `--bg`, `--surface`, `--surface-2`, `--surface-3` |
| Text | `--text`, `--text-soft`, `--text-muted` |
| Brand | `--brand`, `--brand-hover`, `--brand-deep`, `--brand-soft` |
| States | `--ok`, `--warn`, `--danger`, `--info` plus soft variants |
| Lines | `--line`, `--line-soft`, `--focus` |
| Shape | `--r-xs` to `--r-md`, `--r-pill` |
| Spacing | `--s1` to `--s9`, 4px base |
| Type | `--fs-display` down to `--fs-code` |
| Layout | `--w-wide`, `--w-content`, `--w-reading`, `--w-docs` |
| Motion | `--dur-fast`, `--dur`, `--ease` |

One typeface, Instrument Sans, 400 to 700, self-hosted, latin subset.

## Components

Buttons, text links, navigation, breadcrumbs, definition lists, cards,
code blocks with copy controls, tables in scroll containers, notices,
status chips, steps, FAQ disclosures, documentation sidebar, footer.
All in `main.css`. No inline styles anywhere, so the strict
`style-src 'self'` policy in `netlify.toml` never blocks layout.

## Accessibility

- One `h1` per page, no skipped heading levels
- Landmarks, skip link, `aria-current` on the active nav item
- Focus ring on every interactive element
- 44px targets on navigation, footer and controls
- Body text 16.5:1 against the page, muted text 6.5:1
- `prefers-reduced-motion` respected
- Reflows at 320px with no horizontal scroll
- Tables scroll inside their own container

## The mark

One SVG sprite, `<symbol id="avMark">`, used once per page in the header.
Files: `favicon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`,
`og.jpg`.

## Before the first deploy

`https://avenor.netlify.app` is a placeholder. Replace it in `sitemap.xml`,
`robots.txt`, and the `canonical` and `og:url` tags in `build7.py` (or in each
page) once the real domain is live.

Licence: MIT.
