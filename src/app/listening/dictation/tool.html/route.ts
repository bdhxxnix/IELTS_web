import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-static";

// Export the standalone tool alongside the site without duplicating its vocabulary.
export async function GET() {
  const html = await readFile(
    path.join(process.cwd(), "wanglu-dictation-app", "王陆语料库听写练习_v5.html"),
  );
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
