#!/usr/bin/env node
/*
 * Checks what a link-preview crawler will see.
 *
 *   node tools/check-preview.js https://your-domain/
 *
 * Reads the HTML the server sends (no JavaScript), then fetches the og:image
 * and measures it. Exits non-zero if a preview would fail.
 */
const http = require("http");
const https = require("https");

function get(url, ua) {
  return new Promise((resolve, reject) => {
    const lib = url.startsWith("https") ? https : http;
    const req = lib.get(url, { headers: { "user-agent": ua || "TelegramBot (like TwitterBot)" } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return resolve(get(new URL(res.headers.location, url).href, ua));
      }
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }));
    });
    req.on("error", reject);
    req.setTimeout(15000, () => { req.destroy(new Error("timeout")); });
  });
}

function tag(html, prop) {
  const re = new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["'][^>]*content=["']([^"']*)["']`, "i");
  const alt = new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*(?:property|name)=["']${prop}["']`, "i");
  const m = html.match(re) || html.match(alt);
  return m ? m[1] : null;
}

(async () => {
  const url = process.argv[2];
  if (!url) {
    console.error("usage: node tools/check-preview.js https://your-domain/");
    process.exit(2);
  }

  const fail = [];
  const warn = [];

  const page = await get(url).catch((e) => ({ error: e }));
  if (page.error) {
    console.error(`page: FAILED — ${page.error.message}`);
    process.exit(1);
  }
  if (page.status !== 200) {
    console.error(`page: HTTP ${page.status}. A crawler needs a 200 from the final URL.`);
    process.exit(1);
  }

  const html = page.body.toString("utf8");
  const headBytes = Buffer.byteLength(html.split("</head>")[0] || "");

  const need = ["og:title", "og:description", "og:url", "og:image"];
  for (const p of need) {
    const v = tag(html, p);
    if (!v) fail.push(`${p} missing`);
    else if (!v.trim()) fail.push(`${p} empty`);
  }

  const image = tag(html, "og:image");
  const twitterCard = tag(html, "twitter:card");
  if (twitterCard !== "summary_large_image") warn.push("twitter:card is not summary_large_image; Telegram shows a thumbnail instead of a large card");

  if (headBytes > 300 * 1024) fail.push(`meta tags sit past 300 KB of HTML (${headBytes} bytes); WhatsApp reads only the first 300 KB`);

  if (image) {
    const local = /^https?:\/\/(127\.0\.0\.1|localhost)/i.test(image);
    if (!local && !/^https:\/\//i.test(image)) fail.push(`og:image is not an absolute https URL: ${image}`);

    const img = await get(image, "WhatsApp/2.23").catch((e) => ({ error: e }));
    if (img.error) {
      fail.push(`og:image unreachable: ${img.error.message}`);
    } else if (img.status !== 200) {
      fail.push(`og:image returned HTTP ${img.status}`);
    } else {
      const type = (img.headers["content-type"] || "").split(";")[0];
      const kb = img.body.length / 1024;
      if (!/^image\/(jpeg|png)$/.test(type)) fail.push(`og:image content-type is ${type}; use image/jpeg or image/png`);
      if (kb > 600) fail.push(`og:image is ${kb.toFixed(0)} KB; WhatsApp caps at 600 KB`);
      else if (kb > 300) warn.push(`og:image is ${kb.toFixed(0)} KB; under 300 KB is safer`);

      const w = Number(tag(html, "og:image:width")) || null;
      const h = Number(tag(html, "og:image:height")) || null;
      if (w && h) {
        if (w < 300) fail.push(`og:image width ${w}px is under the 300px minimum`);
        if (w / h > 4) fail.push(`og:image aspect ${(w / h).toFixed(2)}:1 is wider than the 4:1 cap`);
      }
      console.log(`image: HTTP ${img.status}, ${type}, ${kb.toFixed(1)} KB${w && h ? `, ${w}x${h}` : ""}`);
    }
  }

  console.log(`page: HTTP ${page.status}, ${Buffer.byteLength(html)} bytes, meta inside first ${headBytes} bytes`);
  console.log(`title: ${tag(html, "og:title")}`);
  console.log(`url:   ${tag(html, "og:url")}`);

  if (warn.length) { console.log("\nwarnings:"); warn.forEach((w) => console.log("  - " + w)); }
  if (fail.length) { console.log("\nfailures:"); fail.forEach((f) => console.log("  - " + f)); process.exit(1); }
  console.log("\npreview: OK");
})();
