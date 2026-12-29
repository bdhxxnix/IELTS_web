import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { books, volumes } from "../src/lib/cambridge.ts";

registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "@/lib/cambridge") {
      return { url: new URL("../src/lib/cambridge.ts", import.meta.url).href, shortCircuit: true };
    }
    return next(specifier, context);
  },
});
const { groupExercises } = await import("../src/lib/listening-groups.ts");
for (const volume of volumes) {
  for (const test of books[volume].tests.keys()) {
    const id = String(volume) + (test + 1);
    const paper = JSON.parse(readFileSync("public/exam/" + id + ".json", "utf8"));
    const groups = groupExercises(paper, volume, test);
    assert.deepEqual(groups.flatMap(group => group.questions), Array.from({ length: 40 }, (_, i) => i + 1), id);
    for (const group of groups) {
      for (const n of group.questions) assert.equal(group.part, Math.ceil(n / 10), id + " Q" + n);
    }
  }
}
