import { MainLayout } from "@/components/layout/MainLayout";
import { SkillNav } from "@/components/study/SkillNav";
import { Practice } from "@/components/study/Practice";

export const metadata = { title: "口语真题练习" };

export default function Page() {
  return <MainLayout>
    <SkillNav skill="speaking" />
    <section className="mx-auto max-w-7xl px-4 pb-16 pt-8 lg:px-8">
      <h1 className="mb-6 text-3xl font-bold text-slate-950">真题练习</h1>
      <Practice skill="speaking" />
    </section>
  </MainLayout>;
}
