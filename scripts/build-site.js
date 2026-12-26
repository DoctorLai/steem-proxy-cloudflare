/*
 * Build the tutorial site that CI deploys to GitHub Pages: copy docs/ to dist/site/ and add the
 * Google AdSense tag when docs/site.json enables it.
 *
 * Usage: npm run build:site
 */
import fs from "node:fs";

const { enabled, client } = JSON.parse(fs.readFileSync("docs/site.json", "utf8")).adsense;

if (typeof enabled !== "boolean") {
  throw new Error("docs/site.json: adsense.enabled must be true or false");
}
if (enabled && !/^ca-pub-\d{16}$/.test(client)) {
  throw new Error("docs/site.json: adsense.client must be ca-pub- followed by 16 digits");
}

const adsenseTag = enabled
  ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}" crossorigin="anonymous"></script>`
  : "";
const page = fs.readFileSync("docs/index.html", "utf8").replace("<!-- ADSENSE -->", adsenseTag);

fs.mkdirSync("dist/site", { recursive: true });
fs.writeFileSync("dist/site/index.html", page);
fs.copyFileSync("docs/sitemap.xml", "dist/site/sitemap.xml");
