import { examIds, lessonFor } from "@/lib/writing-lessons";
import { Practice } from "@/components/study/Practice";

export const metadata = { title: "写作真题练习" };

export default function ExamPage() {
  const references = Object.fromEntries(examIds.filter(id => id.endsWith("-1")).map(id =>
    [id.slice(0, -2), lessonFor(id)!.paragraphs.join("\n\n")]));
  return <><h1 className="my-2 text-3xl font-bold text-slate-950">真题练习</h1>
    <p className="mb-6 text-sm text-slate-600">选择册数和 Test，完成 Task 1 和 Task 2 后可分别批改。</p>
    <Practice references={references} skill="writing" /></>;
}
