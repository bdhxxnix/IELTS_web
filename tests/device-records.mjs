import assert from "node:assert/strict";
import { registerHooks } from "node:module";

registerHooks({
  resolve(name, context, next) {
    if (name === "./cloud") {
      return { shortCircuit: true, url: "data:text/javascript,export const database=async()=>globalThis.db,session=async()=>globalThis.uid" };
    }
    return next(name, context);
  },
});
const { selectOwner, clearDeviceRecords, flush, studyStore } = await import("../src/lib/study-store.ts");
globalThis.window = new EventTarget();
globalThis.localStorage = Object.create({
  getItem(key) { return this[key] ?? null; },
  setItem(key, value) { this[key] = value; },
  removeItem(key) { delete this[key]; },
});
const remove = ["study/a/draft", "conflict/study/a/draft", "ielts:c15:reading:0:history",
  "ielts:reading-type:15:0", "writing:plan:151", "ielts:marks:151", "ielts-assessment-result",
  "detail:ielts:c15:listening:0", "score:ielts:c15:listening:0", "ielts-practice-history"];
const keep = ["study/ab/draft", "conflict/study/ab/draft", "ielts_theme", "unrelated"];
for (const key of [...remove, ...keep]) localStorage.setItem(key, "{}");
selectOwner("a");
selectOwner("");
assert.ok(remove.every(key => localStorage.getItem(key)));
clearDeviceRecords("a");
assert.ok(remove.every(key => !localStorage.getItem(key)));
assert.ok(keep.every(key => localStorage.getItem(key)));
const started = Promise.withResolvers();
const finish = Promise.withResolvers();
globalThis.db = { from: () => ({ insert: () => ({ select: () => {
  started.resolve();
  return finish.promise;
} }) }) };
globalThis.uid = "a";
selectOwner("a");
studyStore.setItem("draft", "example");
const upload = flush();
await started.promise;
selectOwner("");
clearDeviceRecords("a");
selectOwner("ab");
finish.resolve({ data: [{}] });
await upload;
assert.equal(localStorage.getItem("study/a/draft"), null);
assert.equal(localStorage.getItem("study/ab/draft"), "{}");
console.log("Device cleanup and account switching passed");
