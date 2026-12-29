// Node 22: node --experimental-strip-types tests/class-report.mjs
import assert from "node:assert/strict";
import { accuracy, average, reports } from "../src/lib/class-report.ts";

const completedAt = "2026-12-24T08:00:00Z";
const item = "score:ielts:c18:reading:0";
const payload = JSON.stringify([{ completedAt, score: 34, breakdown: { judgement: [5, 8], completion: [7, 7] } }]);
const data = reports([
  { owner_id: "A", item, payload },
  { owner_id: "B", item, payload },
  { owner_id: "A", item: "detail:ielts:c18:reading:0",
    payload: JSON.stringify([{ completedAt, durationSeconds: 3150, missed: [1, 9, 14, 41] }]) },
  { owner_id: "A", item: "draft", payload },
  { owner_id: "A", item, payload: "invalid" },
  { owner_id: "A", item, payload: JSON.stringify([{ completedAt, score: 82 }]) },
]);
const a = data.get("A");
assert.equal(a.length, 1);
assert.equal(a[0].paper, "C18 Test 1 阅读");
assert.equal(average(a), "34.0/40");
assert.equal(average([]), "—");
assert.equal(a[0].seconds, 3150);
assert.deepEqual(a[0].missed, [1, 9, 14]);
assert.equal(data.get("B")[0].missed, undefined);
assert.deepEqual(accuracy(a)[0], { name: "阅读判断", hits: 5, count: 8 });
