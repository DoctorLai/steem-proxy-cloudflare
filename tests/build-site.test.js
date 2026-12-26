import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

const script = path.resolve("scripts/build-site.js");
const client = "ca-pub-1234567890123456";

describe("tutorial site build", () => {
  let dir;

  beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "site-"));
    fs.cpSync("docs", path.join(dir, "docs"), { recursive: true });
  });

  afterEach(() => {
    fs.rmSync(dir, { recursive: true, force: true });
  });

  function build() {
    execFileSync(process.execPath, [script], { cwd: dir, stdio: "pipe" });
    return fs.readFileSync(path.join(dir, "dist/site/index.html"), "utf8");
  }

  function buildWithAdsense(adsense) {
    fs.writeFileSync(path.join(dir, "docs/site.json"), JSON.stringify({ adsense }));
    return build();
  }

  it("adds the AdSense tag only when it is enabled", () => {
    expect(buildWithAdsense({ enabled: true, client })).toContain(
      `adsbygoogle.js?client=${client}"`
    );
    expect(buildWithAdsense({ enabled: false, client })).not.toContain("adsbygoogle.js");
  });

  it("rejects invalid AdSense settings", () => {
    expect(() => buildWithAdsense({ enabled: "false", client })).toThrow("adsense.enabled");
    expect(() => buildWithAdsense({ enabled: true, client: "pub-1" })).toThrow("adsense.client");
  });

  it("lists the canonical URL in the sitemap", () => {
    const [, canonical] = build().match(/rel="canonical" href="([^"]+)"/);
    const sitemap = fs.readFileSync(path.join(dir, "dist/site/sitemap.xml"), "utf8");
    expect(sitemap).toContain(`<loc>${canonical}</loc>`);
  });
});
