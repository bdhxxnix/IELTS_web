import type { Volume } from "@/lib/cambridge";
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

function classify(lines: string[], control: string): ReadingType {
  if (control === "true" || control === "yes") return "judgement";
  if (control?.startsWith("roman")) return "matching";
  if (/^Complete each sentence with the correct ending/im.test(lines.join("\n"))) return "matching";
  const text = lines.join(" ").toLowerCase();
  if (/answer the questions below/.test(text)) return "short-answer";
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
    // Some papers start with directions and omit numbered section headings.
    const starts = [0];
    for (let i = 1; i < lines.length; i++) {
      const heading = /^Questions?\s+\d+/i.test(lines[i]);
      const direction = /^(Do the following statements agree|Complete (?:the|each)|Choose the correct letter|Answer the questions|Label the diagram)/i.test(lines[i]);
      if (heading || (direction && questionNumbers(lines.slice(starts.at(-1), i)).length)) starts.push(i);
    }
    for (const [index, start] of starts.entries()) {
      const block = lines.slice(start, starts[index + 1]);
      const questions = questionNumbers(block);
      if (!questions.length) continue;
      const type = classify(block, controls[questions[0] - 1]);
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


export function headingOptions(code: string) {
  const count = Number(code.slice("roman".length)) || 9;
  return ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x"].slice(0, count);
}
