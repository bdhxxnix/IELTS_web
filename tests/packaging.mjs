import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { protectPages } from "../scripts/protect-pages.mjs";

const work = mkdtempSync(join(tmpdir(), "ielts-pages-test-"));
try {
  const path = join(work, "test.html");
  writeFileSync(path, '<html><head><script src="/IELTS_web/_next/test.js"></script><script>abc</script></head></html>');
  protectPages(work);
  const output = readFileSync(path, "utf8");
  assert.ok(output.indexOf("Content-Security-Policy") < output.indexOf("<script"));
  assert.ok(output.includes("script-src 'self' 'sha256-ungWv48Bz+pBQUDeXa4iI7ADYaOWF3qctBD/YfIAFa0='"));
  assert.ok(output.includes("script-src-attr 'none'"));
} finally {
  rmSync(work, { recursive: true });
}
for (const role of ["anon", "service_role"]) {
  const payload = Buffer.from(JSON.stringify({ role })).toString("base64url");
  const key = "fixture." + payload + ".fixture";
  const run = spawnSync(process.execPath, ["scripts/check-public-env.mjs"], {
    env: { PATH: process.env.PATH, NEXT_PUBLIC_CLOUDBASE_KEY: key }, encoding: "utf8",
  });
  assert.equal(run.status, role === "anon" ? 0 : 1);
  assert.ok(!(run.stdout + run.stderr).includes(key));
}
