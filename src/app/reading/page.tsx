import { StudyHub } from "@/components/study/StudyHub";
import { MainLayout } from "@/components/layout/MainLayout";
import { SkillNav } from "@/components/study/SkillNav";

export const metadata = { title: "阅读技巧", description: "IELTS 阅读评分标准、能力需求与答题技巧。" };

export default function Page() {
  return <MainLayout>
    <SkillNav skill="reading" />
    <section className="mx-auto max-w-7xl px-4 pb-16 pt-8 lg:px-8">
      <StudyHub skill="reading" />
    </section>
  </MainLayout>;
}
