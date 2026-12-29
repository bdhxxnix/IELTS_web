import assert from "node:assert/strict";
import { validateWritingFile } from "../src/lib/writing-file.ts";

for (const [name, type, data, valid] of [
  ["essay.txt", "text/plain", "An essay.", true],
  ["empty.txt", "", "", false],
  ["essay.pdf", "application/pdf", "%PDF-1.7", true],
  ["essay.pdf", "text/plain", "%PDF-1.7", false],
  ["essay.docx", "", "PK\x03\x04[Content_Types].xml word/document.xml", true],
  ["essay.docx", "", "PK\x03\x04", false],
  ["essay.pdf", "", "plain text", false],
  ["essay.txt", "", "binary\0", false],
  ["essay.zip", "", "archive", false],
]) {
  assert.equal((await validateWritingFile(new File([data], name, { type }))) === "", valid, name);
}
