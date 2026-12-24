import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { SkillNav } from "@/components/study/SkillNav";
import { Practice } from "@/components/study/Practice";

export const metadata: Metadata = { title: "听力真题练习" };

export default function ListeningRealExamPage() {
  return <MainLayout>
    <SkillNav skill="listening" />
    <section className="mx-auto max-w-7xl px-4 pb-16 pt-8 lg:px-8">
      <h1 className="my-2 text-3xl font-bold text-slate-950">真题练习</h1>
      <p className="mb-6 text-sm text-slate-600">选择册数和 Test，播放原音并直接填写答案。</p>
      <Practice skill="listening" />
    </section>
  </MainLayout>;
}
