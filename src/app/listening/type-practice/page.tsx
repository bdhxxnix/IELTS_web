import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { SkillNav } from "@/components/study/SkillNav";
import { ListeningTypePractice } from "@/components/listening/ListeningTypePractice";

export const metadata: Metadata = { title: "听力题型针对练习" };

export default function ListeningTypePracticePage() {
  return <MainLayout>
    <SkillNav skill="listening" />
    <section className="mx-auto max-w-7xl px-4 pb-16 pt-8 lg:px-8">
      <h1 className="my-2 text-3xl font-bold text-slate-950">题型针对</h1>
      <p className="text-sm text-slate-600">选择题型开始练习。</p>
      <ListeningTypePractice />
    </section>
  </MainLayout>;
}
