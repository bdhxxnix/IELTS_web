import Link from "next/link";
import { StudyHub } from "@/components/study/StudyHub";

export default function WritingSkills() {
  return <>
    <StudyHub skill="writing" />
    <div className="grid gap-3 sm:grid-cols-2">
      <Link className="pen-card pen-link" href="/writing/grammar">语法 →</Link>
      <Link className="pen-card pen-link" href="/writing/phrases">短语 →</Link>
      <Link className="pen-card pen-link" href="/writing/templates">写作模板 →</Link>
      <Link className="pen-card pen-link" href="/writing/examiner-comments">考官点评 →</Link>
      <Link className="pen-card pen-link" href="/writing/common-mistakes">常见错误 →</Link>
      <Link className="pen-card pen-link" href="/writing/checklists">检查清单 →</Link>
      <Link className="pen-card pen-link" href="/writing/study-plan">学习计划 →</Link>
    </div>
  </>;
}
