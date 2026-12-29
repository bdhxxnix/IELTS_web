"use client";

import Link from "next/link";
import { useState } from "react";
import type { Lesson } from "@/lib/writing-lessons";
import { WritingLesson } from "@/components/writing/WritingLesson";
import "@/components/study/practice.css";

type Group = { guide: string; task: number; label: string; items: Lesson[] };

export function WritingTypePractice({ groups }: { groups: Group[] }) {
  const [selected, setSelected] = useState(groups[0].guide);
  const current = groups.find(group => group.guide === selected)!;

  return <section className="mt-6">
    {[1, 2].map(task => <div key={task} role="group" aria-label={"Task " + task}
      className="mb-3 flex flex-wrap items-center gap-2">
      <strong className="mr-2 text-sm">Task {task}</strong>
      {groups.filter(group => group.task === task).map(group =>
        <button key={group.guide} aria-pressed={selected === group.guide}
          onClick={() => setSelected(group.guide)}
          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 transition hover:border-blue-200 hover:text-blue-700 aria-pressed:border-blue-600 aria-pressed:bg-blue-50 aria-pressed:text-blue-700">
          {group.label}<span className="ml-2 text-xs opacity-60">{group.items.length}</span>
        </button>)}
    </div>)}
    <div className="mt-5 flex flex-wrap justify-between gap-2 text-sm text-slate-500">
      <p>{current.task === 1 ? "图表作文 · 20 分钟 · 至少 150 词" : "议论文 · 40 分钟 · 至少 250 词"}</p>
      <Link className="pen-link" href={current.guide}>查看题型讲解 →</Link>
    </div>
    <div className="mt-5 space-y-5">
      {current.items.map(item => <WritingLesson key={item.id} lesson={item} embedded />)}
    </div>
  </section>;
}
