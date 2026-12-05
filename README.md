# Avenor — website

Static site for Avenor, the Telegram bot. Plain HTML, CSS, JavaScript. No build step.

```
index.html      Home
features.html   What it reads, writes and keeps
privacy.html    Privacy policy
terms.html      Terms of service
404.html        Not found
assets/         css, js, font, mark, icons, share card
netlify.toml    Headers, pretty URLs
_redirects      Clean URLs, short links
```

## Deploy

Netlify → Import from GitHub → this repository.

- Build command: **empty**
- Publish directory: **`.`**

## The mark

The flame character is the brand. It lives in one place, as an SVG sprite:

```html
<symbol id="avMark" viewBox="0 0 512 512"> … </symbol>
```

Reused in the nav, the hero, the closing section, the footer and the 404 page. Files:

| File | Use |
|---|---|
| `assets/img/favicon.svg` | Browser tab |
| `assets/img/icon-192.png` | Android, PWA |
| `assets/img/icon-512.png` | Social preview, app listing |
| `assets/img/apple-touch-icon.png` | iOS home screen |
| `assets/img/og.jpg` | Link preview card |

Favicon and icon links carry `?v=5` so a browser that cached an older mark
picks up the new one.

## Palette

Taken from the mark.

| Token | Hex | RGB | HSL |
|---|---|---|---|
| Base | `#0e1116` | 14, 17, 22 | 216, 22%, 7% |
| Flame top | `#e290f8` | 226, 144, 248 | 288, 88%, 77% |
| Flame mid | `#ac5cf6` | 172, 92, 246 | 271, 89%, 66% |
| Flame deep | `#5d2bc7` | 93, 43, 199 | 259, 64%, 47% |

## Change after the first deploy

Replace `https://avenor.netlify.app` in `sitemap.xml`, `robots.txt` and the
`canonical` / `og:url` tags once Netlify gives you the real domain.

Licence: MIT.
