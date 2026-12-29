import { LinkProgress } from "@/components/layout/LinkProgress";
import type { Metadata } from "next";
import Link from "next/link";
import { MainLayout } from "@/components/layout/MainLayout";
import { SkillNav } from "@/components/study/SkillNav";

export const metadata: Metadata = { title: "听力练习" };

const items = [
  { href: "/listening/dictation", number: "01", title: "基础练习", subtitle: "王陆语料库听写", detail: "用高频词汇听写巩固拼写、词形和常见搭配。" },
  { href: "/listening/real-exam", number: "02", title: "真题练习", subtitle: "完整套题模拟", detail: "在分栏模拟界面完成整套听力试题，边听边作答。" },
  { href: "/listening/type-practice", number: "03", title: "题型针对", subtitle: "常见题型专项", detail: "练习填空、选择、多选、地图和配对题。" },
];

export default function ListeningPracticePage() {
  return <MainLayout>
    <SkillNav skill="listening" />
    <section className="mx-auto max-w-7xl px-4 pb-16 pt-8 lg:px-8">
      <h1 className="mb-6 text-3xl font-bold text-slate-950">听力练习</h1>
      <div className="practice-options grid gap-5 md:grid-cols-3">
        {items.map(item => <Link key={item.href} href={item.href} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
          <span className="text-sm font-semibold text-blue-600">{item.number}</span>
          <h2 className="mt-7 text-2xl font-semibold text-slate-950">{item.title}</h2>
          <p className="mt-2 text-sm font-medium text-slate-500">{item.subtitle}</p>
          <p className="mt-4 min-h-12 text-sm leading-6 text-slate-600">{item.detail}</p>
          <span className="mt-7 inline-block text-sm font-semibold text-blue-700">开始练习 ↗</span><LinkProgress />
        </Link>)}
      </div>
    </section>
  </MainLayout>;
}
