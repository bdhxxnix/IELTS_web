import { books, type Volume } from "@/lib/cambridge";
type PaperText = Record<string, string[]>;
type ReadingType = "completion" | "judgement" | "choice" | "matching" | "short-answer";
export type Exercise = {
  id: string;
  volume: Volume;
  test: number;
  part: number;
  questions: number[];
  type: ReadingType;
  lines: string[];
  passage: string[];
  controls: string[];
};
function questionNumbers(lines: string[]) {
  return [...new Set(lines.flatMap(line => Array.from(line.matchAll(/\{(\d+)\}/g), match => Number(match[1]))))].sort((a, b) => a - b);
}

function classify(lines: string[]): ReadingType {
  const text = lines.join(" ").toLowerCase();
  if (/true\s*\/\s*false\s*\/\s*not given|yes\s*\/\s*no\s*\/\s*not given|true,?\s*false.*not given|yes,?\s*no.*not given/.test(text)) return "judgement";
  if (/match|matching|which paragraph|which section|which person|which researcher|choose the correct heading|list of headings|paragraphs a.?[–-]/.test(text)) return "matching";
  if (/choose (?:the )?correct letter|choose two|choose three|choose the correct answer|which (?:two|three|one)/.test(text)) return "choice";
  if (/complete|completion|write no more than|write one word|write the correct word|label the diagram|fill in/.test(text)) return "completion";
  return "short-answer";
}

export function makeExercises(paper: PaperText, volume: Volume, test: number): Exercise[] {
  const result: Exercise[] = [];
  const controls = paper.readingControls || [];
  for (let part = 1; part <= 3; part++) {
    const lines = paper["r" + part] || [];
    const passage = paper["r" + part + "a"] || [];
    const headings = lines.map((line, index) => /^Questions?\s+\d+/i.test(line) ? index : -1).filter(index => index >= 0);
    const ranges = headings.length
      ? headings.map((start, index) => [start, headings[index + 1] ?? lines.length] as const)
      : [[0, lines.length] as const];
    for (const [start, end] of ranges) {
      const block = lines.slice(start, end);
      const questions = questionNumbers(block);
      if (!questions.length) continue;
      const type = classify(block);
      const previous = result.at(-1);
      if (previous && previous.part === part && previous.type === type && previous.questions.at(-1)! + 1 === questions[0]) {
        previous.questions.push(...questions);
        previous.lines.push(...block);
      } else {
        result.push({
          id: volume + "-" + test + "-" + part + "-" + start,
          volume,
          test,
          part,
          questions,
          type,
          lines: block,
          passage,
          controls,
        });
      }
    }
  }
  return result;
}

