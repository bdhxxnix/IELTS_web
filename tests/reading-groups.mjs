import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { books, volumes } from "../src/lib/cambridge.ts";
import { makeExercises } from "../src/lib/reading-groups.ts";

for (const volume of volumes) {
  for (const test of books[volume].tests.keys()) {
    const id = String(volume) + (test + 1);
    const paper = JSON.parse(readFileSync("public/exam/" + id + ".json", "utf8"));
    const groups = makeExercises(paper, volume, test);
    assert.deepEqual(groups.flatMap(group => group.questions), Array.from({ length: 40 }, (_, i) => i + 1), id);
    for (const group of groups) {
      for (const n of group.questions) {
        const judgement = ["yes", "true"].includes(paper.readingControls[n - 1]);
        assert.equal(group.type === "judgement", judgement, id + " Q" + n);
      }
    }
  }
}
