import { books, type Volume } from "@/lib/cambridge";
import type { QuestionType } from "@/lib/listening-data";
type PaperText = Record<string, string[]>;
export type Exercise = {
  id: string;
  volume: Volume;
  test: number;
  part: number;
  questions: number[];
  type: QuestionType;
  lines: string[];
  controls: string[];
  scriptOnly?: string[];
};
function markers(line: string) {
  const result: number[] = [];
  let rest = line;
  while (rest.includes("{")) {
    const start = rest.indexOf("{");
    const end = rest.indexOf("}", start);
    if (end < 0) break;
    const n = Number(rest.slice(start + 1, end));
    if (Number.isInteger(n)) result.push(n);
    rest = rest.slice(end + 1);
  }
  return result;
}

export function groupExercises(paper: PaperText, volume: Volume, test: number): Exercise[] {
  const result: Exercise[] = [];
  const paired = books[volume].pairs.listening[test];
  const controls = paper.listeningControls || [];
  for (let part = 1; part <= 4; part++) {
    const lines = paper["l" + part] || [];
    const headings = lines.map((line, index) => /^Questions?\b/i.test(line) ? index : -1).filter(index => index >= 0);
    if (headings[0] !== 0) headings.unshift(0);
    const ranges = headings.map((start, i) => [start, headings[i + 1] ?? lines.length] as const);
    for (const [start, end] of ranges) {
      const block = lines.slice(start, end);
      const questions = [...new Set(block.flatMap(markers))].sort((a, b) => a - b);
      if (!questions.length) continue;
      const text = block.join(" ").toLowerCase();
      let type: QuestionType;
      if (text.includes("@map") || /label the map/.test(text)) type = "map";
      else if (/match|each topic|each of the following|for each of the following|which comment|comments from the box/.test(text) ||
        /choose (?:four|five|six|seven|eight|nine|ten) answers from (?:the )?box/.test(text) ||
        /write the correct letter,? a[–-][a-h],? next to/.test(text)) type = "matching";
      else if (/choose\s+(two|three|four|five|six)\s+letters/.test(text) ||
        questions.some(n => paired.includes(n) || paired.includes(n - 1))) type = "multiple-choice";
      else if (questions.every(n => !controls[n - 1])) type = "fill-blank";
      else type = "choice";
      result.push({ id: volume + "-" + test + "-" + part + "-" + start, volume, test, part, questions, type, lines: block, controls, scriptOnly: paper["scriptOnly" + part] });
    }
  }
  const merged: Exercise[] = [];
  for (const exercise of result) {
    const previous = merged.at(-1);
    if (previous && previous.volume === exercise.volume && previous.test === exercise.test &&
      previous.part === exercise.part && previous.type === exercise.type &&
      previous.questions.at(-1)! + 1 === exercise.questions[0]) {
      previous.questions.push(...exercise.questions);
      previous.lines.push(...exercise.lines);
    } else {
      merged.push({ ...exercise, questions: exercise.questions.slice(), lines: exercise.lines.slice() });
    }
  }
  return merged;
}

