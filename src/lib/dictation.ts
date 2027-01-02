const VARIANTS = [
  ["organise", "organize"],
  ["organisation", "organization"],
  ["colour", "color"],
  ["licence", "license"],
  ["practise", "practice"],
  ["defence", "defense"],
  ["offence", "offense"],
  ["labour", "labor"],
  ["behaviour", "behavior"],
  ["favourite", "favorite"],
  ["neighbour", "neighbor"],
  ["honour", "honor"],
  ["recognise", "recognize"],
  ["specialise", "specialize"],
  ["analyse", "analyze"],
  ["travelled", "traveled"],
  ["travelling", "traveling"],
  ["catalogue", "catalog"],
  ["programme", "program"],
];

function norm(s: string) {
  return s.trim().toLowerCase().replace(/\s+/g, " ");
}
export function isOk(inp: string, ans: string) {
  const a = norm(inp),
    b = norm(ans);
  if (a === b) return true;
  for (const [uk, us] of VARIANTS)
    if ((a === uk && b === us) || (a === us && b === uk)) return true;
  return false;
}
export type Word = { w: string; p: string; m: string };
export type Answer = Word & { typed: string; ok: boolean };
export type Attempt = {
  n: number;
  pct: number;
  correct: number;
  total: number;
  mode: string;
  date: string;
  wrong: Answer[];
  all?: Answer[];
};
export type Entry = {
  word: string;
  phon: string;
  mean: string;
  chap: string;
  n: number;
  d: string;
};
export type Draft = {
  shuffle: boolean;
  indices: number[];
  values: string[];
  graded: ("ok" | "err" | "skip" | null)[];
  activeIdx: number;
  alignHistory: string[][];
  savedAt: string;
};
export type Session = { chapter: string; words: Word[]; draft: Draft };
export function load<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem("wl3_" + key) || "null") ?? fallback;
  } catch {
    return fallback;
  }
}
export function save(key: string, data: unknown) {
  try {
    localStorage.setItem("wl3_" + key, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
export function session(
  chapter: string,
  source: Word[],
  shuffle: boolean,
  resume?: Draft,
): Session {
  const indices = source.map((_, i) => i);
  if (shuffle && !resume)
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
  const draft = resume ?? {
    shuffle,
    indices,
    values: source.map(() => ""),
    graded: source.map(() => null),
    activeIdx: 0,
    alignHistory: [],
    savedAt: "",
  };
  return { chapter, words: draft.indices.map((i) => source[i]), draft };
}
