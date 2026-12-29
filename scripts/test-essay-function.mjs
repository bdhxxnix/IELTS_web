import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { evaluate } from "../cloudbase/functions/gradeEssay/index.js";

const user = { uid: "student", isAnonymous: false };
const text = readFileSync("src/lib/writing-models/202-1.txt", "utf8").split("\n\n").slice(2).join("\n\n");
const input = { text, promptId: "202-1", uid: "ignored" };
const claimed = async uid => { assert.equal(uid, user.uid); return true; };
const invoke = async (...args) => (await evaluate(...args)).code;
assert.equal(await invoke(input, {}), "LOGIN");
assert.equal(await invoke(input, { ...user, isAnonymous: true }), "LOGIN");
assert.equal(await invoke(input, user), "UNAVAILABLE");
assert.equal(await invoke({ ...input, promptId: "missing" }, user), "INVALID");
assert.equal(await invoke({ ...input, text: "Short" }, user), "INVALID");
assert.equal(await invoke(input, user, "test", async () => false), "LIMIT");
assert.equal(await invoke(input, user, "test", claimed, async () => ({ ok: false })), "UNAVAILABLE");
const raw = { readable: true, edits: [{ original: "invented quote", revision: "test", reason: "test" }] };
for (const [i, key] of ["task", "coherence", "vocabulary", "grammar"].entries()) {
  raw[key] = { score: 5 + i, feedback: "Test feedback" };
}
const transport = async (_, options) => {
  const parts = JSON.parse(options.body).messages[1].content;
  assert.equal(parts.length, 3);
  assert.match(parts[1].image_url.url, /^data:image\/jpeg;base64,/);
  return Response.json({ choices: [{ finish_reason: "stop", message: { content: JSON.stringify(raw) } }] });
};
const { result } = await evaluate(input, user, "test", claimed, transport);
assert.equal(result.band, 6.5);
assert.equal(result.criteria.length, 4);
assert.equal(result.edits.length, 0);
raw.grammar.score = 10;
await assert.rejects(evaluate(input, user, "test", claimed, transport));
console.log("Essay function contract checks passed without external requests");
