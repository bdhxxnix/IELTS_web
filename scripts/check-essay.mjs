import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { checkEssay, grade } from "../src/lib/essay-grader.ts";

const load = path => readFileSync(path, "utf8");
const directory = "src/lib/writing-models/";
const samples = readdirSync(directory).filter(file => /^\d+-[12]\.txt$/.test(file));
assert.ok(samples.length > 0);
for (const file of samples) {
  const [id, part] = file.slice(0, -4).split("-");
  const task = Number(part);
  const paper = JSON.parse(load("public/exam/" + id + ".json"));
  const text = load(directory + file).split("\n\n").slice(2).join("\n\n");
  const input = { task, text, prompt: paper["w" + task].join(" ") };
  assert.equal(checkEssay(input), "");
  for (const invalid of ["Too short.", "This is a repeated sentence. ".repeat(40),
    text.replace(/[a-z]+/gi, word => [...word].reverse().join(""))]) {
    assert.ok(checkEssay({ ...input, text: invalid }));
    assert.equal(await grade({ ...input, text: invalid }), null);
  }
}
console.log("Passed input checks for", samples.length, "answers and their corrupted variants.");

// Never pass labels to the grader. Count failures and abstentions in coverage.
if (process.argv[2]) {
  const records = JSON.parse(load(process.argv[2]));
  assert.ok(Array.isArray(records) && records.length);
  const measures = new Map();
  function compare(name, expected, actual) {
    assert.ok(Number.isFinite(expected) && expected >= 0 && expected <= 9);
    const row = measures.get(name) ?? { total: 0, errors: [] };
    row.total++;
    if (Number.isFinite(actual)) row.errors.push(Math.abs(expected - actual));
    measures.set(name, row);
  }

  for (const [index, { task, text, prompt, reference, scores, band }] of records.entries()) {
    assert.ok(task === 1 || task === 2);
    if (scores) assert.ok(Array.isArray(scores) && scores.length === 4);
    assert.ok(scores || band !== undefined);
    const target = band ?? Math.round(scores.reduce((a, b) => a + b, 0) / 2) / 2;
    let result;
    try {
      result = await grade({ task, text, prompt, reference }, AbortSignal.timeout(420000));
    } catch {
      console.warn("No valid prediction for record", index + 1);
    }
    const prefix = "Task " + task + " ";
    compare(prefix + "overall", target, result?.band);
    scores?.forEach((score, i) => {
      const name = [task === 1 ? "TA" : "TR", "CC", "LR", "GRA"][i];
      compare(prefix + name, score, result?.criteria[i].score);
    });
  }

  for (const [name, { total, errors }] of measures) {
    const within = errors.filter(error => error <= 0.5).length;
    console.log(name, {
      total, within, missing: total - errors.length,
      meanAbsoluteError: errors.length ? errors.reduce((a, b) => a + b, 0) / errors.length : null,
      maximumError: errors.length ? Math.max(...errors) : null,
    });
    if (within !== total) process.exitCode = 1;
  }
}
