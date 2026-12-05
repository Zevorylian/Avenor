# Avenor — website

Static site. Plain HTML, CSS, JavaScript. No build step.

```
index.html      Home
features.html   What it reads, writes and keeps
privacy.html    Privacy policy
terms.html      Terms of service
404.html        Not found
assets/         css, js, font, mark, icons, share card
```

## Deploy

Netlify → Import from GitHub → this repository.

- Build command: **empty**
- Publish directory: **`.`**

## The mark

One SVG sprite, `<symbol id="avMark">`, used once per page in the header.
Files: `favicon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `og.jpg`.

## Palette

| Token | Hex | RGB |
|---|---|---|
| Base | `#0e1116` | 14, 17, 22 |
| Flame top | `#e290f8` | 226, 144, 248 |
| Flame mid | `#ac5cf6` | 172, 92, 246 |
| Flame deep | `#5d2bc7` | 93, 43, 199 |

Replace `https://avenor.netlify.app` in `sitemap.xml`, `robots.txt` and the
canonical tags once the domain is live.
