"use client";

import { AttemptReview } from "./AttemptReview";
import type { RecordRow } from "@/lib/class-report";

const sections: [RegExp, string][] = [
  [/^ielts:c\d+:(listening|reading):\d+:history$/, "听读真题 · 交卷记录"],
  [/^ielts:c\d+:(listening|reading):\d+$/, "听读真题 · 作答草稿"],
  [/^ielts:marks:/, "阅读批注与笔记"],
  [/^ielts-practice-draft$/, "计时写作草稿"],
  [/^ielts-practice-history$/, "写作练习记录"],
  [/^ielts:c\d+:writing:/, "写作真题草稿与答题"],
  [/^writing:/, "写作笔记与学习计划"],
  [/^personal:/, "学生个人资料"],
];

function label(item: string) {
  return sections.find(([pattern]) => pattern.test(item))?.[1] || "其他学习记录";
}

function pretty(payload: string | null) {
  if (payload === null) return "已清除";
  try { return JSON.stringify(JSON.parse(payload), null, 2); }
  catch { return payload; }
}

export function StudentArchive({ rows }: { rows: RecordRow[] }) {
  if (!rows.length) return <p>暂无已同步的学习记录。</p>;
  const groups = new Map<string, RecordRow[]>();
  for (const row of rows) {
    const name = label(row.item);
    const list = groups.get(name) || [];
    list.push(row);
    groups.set(name, list);
  }
  return <section className="student-archive">
    <h3>完整学习记录 · {rows.length} 项</h3>
    <p>包含已同步的作答、草稿、批注、学习笔记和个人资料。</p>
    {[...groups].map(([name, records]) => <details key={name}>
      <summary>{name} · {records.length} 项</summary>
      {records.map(row => row.item.endsWith(":history")
        ? <AttemptReview key={row.item} item={row.item} payload={row.payload || "[]"} />
        : <details key={row.item} className="archive-item">
          <summary>{row.item}</summary>
          <pre>{pretty(row.payload)}</pre>
        </details>)}
    </details>)}
  </section>;
}
