import Link from "next/link";
import { StudyHub } from "@/components/study/StudyHub";
import { MainLayout } from "@/components/layout/MainLayout";
import { SkillNav } from "@/components/study/SkillNav";

export const metadata = { title: "口语技巧", description: "IELTS 口语评分标准、能力需求与答题技巧。" };

export default function Page() {
  return <MainLayout>
    <SkillNav skill="speaking" />
    <section className="mx-auto max-w-7xl px-4 pb-16 pt-8 lg:px-8">
      <StudyHub skill="speaking" />
      <Link className="font-semibold text-blue-600" href="/services/speaking">口语模考 →</Link>
    </section>
  </MainLayout>;
}
