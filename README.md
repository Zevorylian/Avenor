# Avenor — website

Static site. Plain HTML, CSS and JavaScript. No build step, no framework, no
dependencies.

```
index.html      Home
features.html   What it reads, writes and keeps
privacy.html    Privacy policy
terms.html      Terms of service
404.html        Not found
assets/css      main.css, one file, tokens at the top
assets/js       main.js, nav state and the mobile menu
assets/fonts    Instrument Sans, variable, latin subset
assets/img      mark, icons, share card
netlify.toml    Publish root, headers, caching, pretty URLs
_redirects      Clean URLs and short links
robots.txt      Crawl rules and sitemap pointer
sitemap.xml     Four public pages
CHANGELOG.md    What changed and when
```

## Deploy

Netlify → Import from GitHub → this repository.

- Build command: **empty**
- Publish directory: **`.`**

`netlify.toml` already sets both. Every push to `main` redeploys.

## Design tokens

Everything visual comes from the `:root` block at the top of
`assets/css/main.css`. Change a token, not a component.

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0e1116` | Page |
| `--text` | `#f3eff8` | Body copy |
| `--soft` | `#cbc3da` | Secondary copy |
| `--muted` | `#948aa9` | Meta, captions |
| `--purple` | `#ac5cf6` | Primary action |
| `--pink` | `#e290f8` | Hover, focus |
| `--line` / `--line-2` | 14% / 7% white | Rules |

Type is one family, Instrument Sans, 400 to 700. Sizes are fluid `clamp()`
values so there are no breakpoint jumps.

## The mark

One SVG sprite, `<symbol id="avMark">`, used once per page in the header.
Icons live beside it:

| File | Use |
|---|---|
| `favicon.svg` | Browser tab |
| `icon-192.png` | Android |
| `icon-512.png` | Social preview, app listing |
| `apple-touch-icon.png` | iOS home screen |
| `og.jpg` | Link preview |

## Accessibility

- One `h1` per page, no heading level skipped
- Skip link, landmarks, `aria-current` on the active nav item
- Focus ring on every interactive element, 2px, offset 3px
- 44px touch targets on navigation and footer
- Body text at 15.5:1 against the page, muted text at 6.5:1
- `prefers-reduced-motion` respected
- Reflows at 320px with no horizontal scroll
- No inline styles, so the Content-Security-Policy stays strict

## Security headers

`netlify.toml` sets `Content-Security-Policy`, `X-Content-Type-Options`,
`X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy` on every path.

## Change after the first deploy

`https://avenor.netlify.app` is a placeholder. Replace it in `sitemap.xml`,
`robots.txt`, and the `canonical` and `og:url` tags once the real domain is
live.

Licence: MIT.
