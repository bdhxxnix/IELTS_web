import assert from "node:assert/strict";
import { registerHooks } from "node:module";

registerHooks({
  resolve(name, context, next) {
    if (name === "./cloud") {
      return { shortCircuit: true, url: "data:text/javascript,export const saveRecord=(...args)=>globalThis.save(...args),database=async()=>globalThis.db,session=async()=>globalThis.uid" };
    }
    return next(name, context);
  },
});
const { importGuest, selectOwner, clearDeviceRecords, flush, studyStore } = await import("../src/lib/study-store.ts");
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
globalThis.save = async (uid, key, payload) => {
  assert.deepEqual([uid, key, payload], ["a", "draft", "example"]);
  started.resolve();
  return finish.promise;
};
globalThis.uid = "a";
selectOwner("a");
studyStore.setItem("draft", "example");
const upload = flush();
await started.promise;
selectOwner("");
clearDeviceRecords("a");
selectOwner("ab");
finish.resolve("saved");
await upload;
assert.equal(localStorage.getItem("study/a/draft"), null);
assert.equal(localStorage.getItem("study/ab/draft"), "{}");
localStorage.setItem("writing:test", "copied");
localStorage.setItem("writing:keep", "different");
localStorage.setItem("study/ab/writing:keep", JSON.stringify({ payload: "existing", revision: "old" }));
globalThis.uid = "ab";
globalThis.save = async () => { throw new Error("offline"); };
await assert.rejects(importGuest(true), /offline/);
assert.equal(localStorage.getItem("writing:test"), "copied");
globalThis.save = async () => "saved";
await importGuest(true);
assert.equal(localStorage.getItem("writing:test"), null);
assert.equal(localStorage.getItem("writing:keep"), "different");
assert.equal(studyStore.getItem("writing:test"), "copied");
selectOwner("");
console.log("Device cleanup, account switching and guest migration passed");
