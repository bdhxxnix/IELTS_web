import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { extname } from "node:path";

const dir = "cloudbase/functions/gradeEssay/bundle";
mkdirSync(dir, { recursive: true });
execFileSync(process.execPath, ["node_modules/typescript/bin/tsc", "--module", "commonjs",
  "--target", "es2022", "--skipLibCheck", "--outDir", dir,
  "src/lib/writing-lessons.ts", "src/lib/essay-grader.ts"], { stdio: "inherit" });
const require = createRequire(import.meta.url);
const { lessons, examIds, lessonFor } = require("../" + dir + "/writing-lessons.js");
const questions = {};
for (const id of [...examIds, ...lessons.map(item => item.id)]) {
  const { task, prompt, images } = lessonFor(id);
  const charts = images.map((path, i) => {
    const name = id + "-" + i + extname(path);
    writeFileSync(dir + "/" + name, readFileSync("public" + path));
    return name;
  });
  const table = id === "table-gp-appointments"
    ? "Day,Appointments,Attended,Missed\nSun,5710,87%,6%\nMon,1385000,91%,4%\nTue,1174000,90%,5%\nWed,1218000,91%,4%\nThu,1208000,91%,3%\nFri,1173000,91%,5%"
    : undefined;
  if (task === 1 && !charts.length && !table) throw new Error("Missing chart " + id);
  questions[id] = { task, prompt, charts, table };
}
writeFileSync(dir + "/questions.json", JSON.stringify(questions));
console.log(Object.keys(questions).length + " writing tasks packaged");
