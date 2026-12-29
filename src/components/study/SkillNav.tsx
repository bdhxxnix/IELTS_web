"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Skill } from "@/lib/cambridge";
import { LinkProgress } from "../layout/LinkProgress";

const names = { listening: "听力", reading: "阅读", writing: "写作", speaking: "口语" };
const tabs = {
  listening: [["dictation", "基础练习"], ["real-exam", "真题练习"], ["type-practice", "题型针对"]],
  reading: [["real-exam", "真题练习"], ["type-practice", "题型针对"]],
  writing: [["", "题型练习"], ["real-exam", "真题练习"], ["vocabulary", "话题词汇"], ["history", "我的作文"]],
  speaking: [["practice", "话题练习"], ["real-exam", "真题练习"]],
};

export function SkillNav({ skill }: { skill: Skill }) {
  const root = "/" + skill;
  const path = usePathname().slice(root.length).split("/")[1] ?? "";
  const writing = skill === "writing";
  const current = writing && /^(lesson|task[12]|practice)$/.test(path) ? "" : path;
  const practice = writing ? tabs.writing.some(([key]) => key === current) : !!path;
  const modes = [[writing ? "/skills" : "", "技巧"], [writing ? "" : "/practice", "练习"]];

  return <div data-skill={skill} className="skill-bar border-b border-slate-200 bg-white pt-[72px]">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3 lg:px-8">
      <strong className="skill-label">{names[skill]}</strong>
      <nav aria-label={names[skill]+"板块"} className="skill-modes">
        {modes.map(([suffix, label], i) => <Link key={label} href={root+suffix}
          aria-current={Number(practice) === i ? "true" : undefined}>{label}<LinkProgress /></Link>)}
      </nav>
      {practice && <nav aria-label={names[skill]+"练习类型"} className="skill-types">
        {tabs[skill].map(([key, label]) => <Link key={key} href={key ? root+"/"+key : root}
          aria-current={current === key ? "page" : undefined}>{label}<LinkProgress /></Link>)}
      </nav>}
    </div>
  </div>;
}
