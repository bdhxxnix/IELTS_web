import { protectPages } from "./protect-pages.mjs";
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";

// GitHub Pages serves a project at /repo/ until its own domain is bound.
// Keep both URL layouts available during the transition.
const root = "pages-dist";
const custom = new URL(process.env.PAGES_ORIGIN).hostname === "andyielts.top";
if (existsSync(root)) throw new Error("Use a fresh pages-dist directory");
for (const file of ["index.html", "account.html", "listening/dictation/tool.html"]) {
  if (!existsSync("out/" + file)) throw new Error("Missing export " + file);
}
mkdirSync(root);
cpSync("out", custom ? root + "/IELTS_web" : root, { recursive: true });
protectPages(custom ? root + "/IELTS_web" : root);
writeFileSync(root + "/.nojekyll", "");
if (custom) {
  cpSync("out/index.txt", root + "/IELTS_web.txt");
  writeFileSync(root + "/index.html", `<!doctype html><html lang="zh-CN"><head>
<meta charset="utf-8"><title>IELTS 自习室</title>
<script>location.replace("/IELTS_web/index.html"+location.search+location.hash)</script>
<meta http-equiv="refresh" content="0;url=/IELTS_web/index.html">
</head><body><a href="/IELTS_web/index.html">进入雅思自习室</a></body></html>`);
}
