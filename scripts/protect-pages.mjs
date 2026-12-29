import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";

// Apply at packaging time, before any Next bootstrap scripts in each document.
// Next streams route-specific inline data, so each page needs its own hash set.
export function protectPages(directory) {
  let count = 0;
  for (const name of readdirSync(directory, { recursive: true })) {
    if (!name.endsWith(".html")) continue;
    const path = join(directory, name);
    if (name.startsWith("_next/") || !statSync(path).isFile()) continue;
    const html = readFileSync(path, "utf8");
    if (!html.includes("/IELTS_web/_next/")) continue;
    if (!html.includes("<head>")) throw new Error("Missing document head: " + name);
    const hashes = new Set();
    for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      if (/\bsrc\s*=/i.test(attrs) || !body) continue;
      const hash = createHash("sha256").update(body.replace(/\r\n?/g, "\n")).digest("base64");
      hashes.add("'sha256-" + hash + "'");
    }
    if (!hashes.size) throw new Error("Missing Next bootstrap: " + name);
    const policy = [
      "default-src 'self'", "base-uri 'self'", "object-src 'none'", "form-action 'self'",
      "script-src 'self' " + [...hashes].join(" "), "script-src-attr 'none'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' data: https://fonts.gstatic.com",
      "img-src 'self' data: blob: https://images.unsplash.com",
      "media-src 'self' blob:", "worker-src 'self' blob:", "frame-src 'self'",
      "connect-src 'self' https://*.tcloudbasegateway.com https://*.tcloudbase.com https://*.cloudbase.net https://*.tcb.qcloud.la https://*.tencentcloudapi.com https://*.myqcloud.com",
      "upgrade-insecure-requests",
    ].join("; ");
    const meta = '<meta http-equiv="Content-Security-Policy" content="' + policy + '">';
    writeFileSync(path, html.replace("<head>", "<head>" + meta));
    count++;
  }
  if (!count) throw new Error("No exported app pages found");
  console.log("Packaged", count, "pages with script hashes");
}
