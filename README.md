# Avenor — website

The marketing and documentation site for **Avenor**, the self-hosted AI assistant for Telegram and
Discord. Plain HTML, CSS and JavaScript: no build step, no framework, no `node_modules`.

```
.
├── index.html          Home
├── features.html       Every capability, with the fallback chain behind it
├── commands.html       Command reference (searchable, filterable)
├── docs.html           Setup, configuration, deploy, troubleshooting
├── privacy.html        Privacy policy
├── terms.html          Terms of service
├── 404.html            Not found
├── netlify.toml        Headers, caching, pretty URLs
├── _redirects          Short URLs: /docs, /commands, /telegram, /github …
├── robots.txt
├── sitemap.xml
└── assets/
    ├── css/main.css    Design tokens + every component (one file, hand-written)
    ├── js/main.js      Nav, menu, copy buttons, command search, TOC scroll-spy
    ├── fonts/          JetBrains Mono + IBM Plex Sans (self-hosted woff2)
    └── img/            Logo, favicon, apple-touch-icon, Open Graph card
```

## Deploy on Netlify

**Option A — connect the repository (recommended)**

1. Netlify → *Add new site* → *Import an existing project* → GitHub → `Zevorylian/Avenor`.
2. Build command: **leave empty**. Publish directory: **`.`** (the repository root).
3. Deploy. Every push to `main` redeploys.

`netlify.toml` already sets `publish = "."` and a blank build command, so the defaults are correct.

**Option B — drag and drop**

Drag this folder onto <https://app.netlify.com/drop>.

## One thing to change after the first deploy

The canonical URL, Open Graph URL and sitemap all point at a placeholder domain,
`https://avenor.netlify.app`. After Netlify gives you the real subdomain (or you attach a custom
domain), replace it in:

- `sitemap.xml` and `robots.txt`
- the `SITE_URL` constant in the page `<head>` blocks — it appears in `<link rel="canonical">` and
  `<meta property="og:url">` on every page

Then bump the `?v=` on `main.css` and `main.js` in each page so browsers pick up the change.

## Editing

- **Design tokens** — colours, spacing, type, radii — are the `:root` block at the top of
  `assets/css/main.css`. Change a token, not a component.
- **Shared shell** (nav + footer) is duplicated in every page on purpose: it keeps the site static,
  indexable and free of JavaScript-only rendering.
- **Add a page** — copy `404.html`, change the `<!--meta … -->` block at the top, and add the file to
  `sitemap.xml`.

## Brand

| Token | Value | Use |
|---|---|---|
| Ink | `#070a11` | Page background |
| Signal | `#3ae3a5` | Primary accent, CTA, "running" states |
| Iris | `#7b8cff` | Secondary accent, user-side chat bubbles |
| Text | `#e9eef7` | Body copy |
| Muted | `#9aa7bc` | Secondary copy |

Type: **JetBrains Mono** for headings, labels and code; **IBM Plex Sans** for body copy. Both are
self-hosted, variable-weight woff2, subset to Latin.

## Accessibility

Skip link, visible focus rings, 44px minimum tap targets, `aria-expanded` on the mobile menu,
labelled search input, `aria-pressed` filter chips, `prefers-reduced-motion` respected, and contrast
checked against the dark surface.

## Licence

The website content and code are MIT, matching the bot. Avenor is not affiliated with Telegram or
Discord.
