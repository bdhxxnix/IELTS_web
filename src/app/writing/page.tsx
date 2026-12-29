import Link from "next/link";
import { WritingTypePractice } from "@/components/writing/WritingTypePractice";
import { examIds, lessonFor, lessons } from "@/lib/writing-lessons";

export const metadata = { title: "写作题型练习" };

// Paper numbers follow the Cambridge volume and Test number.
const papers: Record<string, string[]> = {
  "line-graph": ["152", "161", "174", "181", "184", "191", "211"],
  "bar-chart": ["151", "173", "182"],
  "pie-chart": [],
  table: ["201"],
  process: ["153", "162", "164", "193", "204", "213"],
  map: ["163", "171", "183", "192", "202", "212"],
  "mixed-charts": ["154", "172", "194", "203", "214"],
  opinion: ["152", "163", "181", "192", "193", "201", "211"],
  discussion: ["153", "173", "182", "191", "212"],
  "advantages-disadvantages": ["154"],
  "problems-solutions": [],
  "two-part": ["151", "161", "162", "172", "202", "204", "214"],
  outweigh: ["164", "171", "184", "203", "213"],
  "positive-negative": ["174", "183", "194"],
};

export default function WritingPage() {
  const remaining = new Set(examIds);
  const groups = Array.from(new Set(lessons.map(item => item.contentPageUrl)), guide => {
    const examples = lessons.filter(item => item.contentPageUrl === guide);
    const task = "chartType" in examples[0] ? 1 : 2;
    const exams = papers[guide.split("/").at(-1)!].map(paper => {
      const id = paper + "-" + task;
      if (!remaining.delete(id)) throw new Error("Invalid or duplicate writing task " + id);
      return lessonFor(id)!;
    });
    return {
      guide, task, label: examples[0].label.split(" — ")[0],
      items: [...exams, ...examples.map(item => lessonFor(item.id)!)],
    };
  });
  if (remaining.size) throw new Error("Unclassified writing tasks " + [...remaining].join(", "));

  return <>
    <header className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="my-2 text-3xl font-bold text-slate-950">题型练习</h1>
        <p className="text-sm text-slate-600">选择题型开始写作，完成后可批改作文。</p>
      </div>
      <Link className="pen-link" href="/writing/practice">自由计时练习 →</Link>
    </header>
    <WritingTypePractice groups={groups} />
  </>;
}
