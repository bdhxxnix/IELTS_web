import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { books, grade } from "../src/lib/cambridge.ts";
import { headingOptions, makeExercises } from "../src/lib/reading-groups.ts";

for (const volume of [15, 16]) {
  for (let test = 0; test < 4; test++) {
    const id = String(volume) + (test + 1);
    const paper = JSON.parse(readFileSync("public/exam/" + id + ".json", "utf8"));
    const scripts = JSON.parse(readFileSync("public/exam/" + id + "-audio.json", "utf8"));
    assert.equal(scripts.length, 4);
    for (const [i, script] of scripts.entries()) {
      assert.ok(script.join(" ").length > 1500);
      if (id === "154" && i < 2) assert.deepEqual(paper["scriptOnly" + (i + 1)], script);
      else assert.ok(statSync("public/c" + volume + "/" + (test + 1) + "-" + (i + 1) + ".mp3").size > 100000);
    }
    for (const skill of ["listening", "reading"]) {
      const keys = books[volume].keys[skill][test].split(" ");
      const controls = paper[skill + "Controls"];
      assert.equal(keys.length, 40);
      assert.equal(controls.length, 40);
      const answers = keys.map((key, i) => {
        const code = controls[i];
        if (code.startsWith("roman")) assert.ok(headingOptions(code).includes(key));
        else if (code.length === 1) assert.ok(/^[A-K]$/.test(key) && key <= code, id + " Q" + (i + 1));
        else if (code === "true") assert.ok(["TRUE", "FALSE", "NOT_GIVEN"].includes(key));
        else if (code === "yes") assert.ok(["YES", "NO", "NOT_GIVEN"].includes(key));
        else assert.ok(!/^[A-K]$/.test(key));
        return key.split("/")[0].replaceAll("_", " ");
      });
      for (const n of books[volume].pairs[skill][test]) {
        [answers[n - 1], answers[n]] = [answers[n], answers[n - 1]];
      }
      assert.ok(grade(volume, skill, test, answers).every(item => item.correct));
    }
    const groups = makeExercises(paper, volume, test);
    for (const group of groups) {
      assert.ok(group.passage.join(" ").length > 2500);
      for (const n of group.questions) assert.equal(group.part, n <= 13 ? 1 : n <= 26 ? 2 : 3);
    }
    if (id === "164") assert.deepEqual(groups.find(group => group.type === "short-answer").questions, [11, 12, 13]);
    for (const line of Object.values(paper).flat()) {
      if (["@map", "@diagram", "@chart"].includes(line)) {
        const suffix = line === "@chart" ? "" : line.slice(1);
        assert.ok(statSync("public/exam/" + id + suffix + ".jpg").size > 0);
      }
    }
    assert.equal(paper.s1.filter(line => /^PART [123]$/.test(line)).length, 3);
    assert.ok(paper.w1.includes("@chart") && paper.w2.includes("Write at least 250 words."));
  }
}
