# Avenor — website

Static site for Avenor, the self-hosted Telegram assistant. Plain HTML, CSS and JavaScript.
No build step, no framework.

```
index.html      Home
features.html   What it does
privacy.html    Privacy policy
terms.html      Terms of service
404.html        Not found
assets/         css, js, font, logo, share card
netlify.toml    Headers, pretty URLs
_redirects      Clean URLs, short links
```

## Deploy

Netlify → Import from GitHub → this repository.

- Build command: **empty**
- Publish directory: **`.`**

## Change after the first deploy

The canonical URL, share image URL and sitemap use the placeholder
`https://avenor.netlify.app`. Replace it in `sitemap.xml`, `robots.txt`, and the
`canonical` / `og:url` tags in each page once Netlify gives you the real domain.

## Brand

| Token | Hex | RGB | HSL |
|---|---|---|---|
| Bone | `#f4f1ea` | 244, 241, 234 | 44, 26%, 94% |
| Ink | `#1f1815` | 31, 24, 21 | 17, 19%, 10% |
| Oxblood | `#8c2f39` | 140, 47, 57 | 355, 50%, 37% |

Type: Instrument Sans, one family, self-hosted.

Licence: MIT.
