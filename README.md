# Avenor — website

Static site for Avenor, the Telegram bot. Plain HTML, CSS, JavaScript. No build step.

```
index.html      Home
features.html   What it does
privacy.html    Privacy policy
terms.html      Terms of service
404.html        Not found
assets/         css, js, font, mark, share card
netlify.toml    Headers, pretty URLs
_redirects      Clean URLs, short links
```

## Deploy

Netlify → Import from GitHub → this repository.

- Build command: **empty**
- Publish directory: **`.`**

## Brand

Colours come from the bot's own mark.

| Token | Hex | RGB | HSL |
|---|---|---|---|
| Base | `#0e1116` | 14, 17, 22 | 216, 22%, 7% |
| Flame top | `#e290f8` | 226, 144, 248 | 288, 88%, 77% |
| Flame mid | `#ac5cf6` | 172, 92, 246 | 271, 89%, 66% |
| Flame deep | `#5d2bc7` | 93, 43, 199 | 259, 64%, 47% |

The mark is inlined once as an SVG sprite (`#avMark`) and reused in the nav,
the hero, the call to action and the 404 page. Change it in one place:
`build4.py` on the generator, or the `<symbol id="avMark">` block in each page.

## Change after the first deploy

Replace `https://avenor.netlify.app` in `sitemap.xml`, `robots.txt` and the
`canonical` / `og:url` tags once Netlify gives you the real domain.

Licence: MIT.
