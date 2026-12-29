import { LinkProgress } from "@/components/layout/LinkProgress";
import type { Metadata } from "next";
import Link from "next/link";
import { MainLayout } from "@/components/layout/MainLayout";
import { SkillNav } from "@/components/study/SkillNav";

export const metadata: Metadata = { title: "阅读练习" };

const items = [
  { href: "#basic", number: "01", title: "基础练习", subtitle: "按章节巩固阅读基本功", detail: "《阅读真经5》章节练习正在整理，内容开放后可逐章练习与批改。", disabled: true },
  { href: "/reading/real-exam", number: "02", title: "真题练习", subtitle: "Cambridge 阅读真题", detail: "按册数和 Test 完成 Passage，提交后查看答案与正确情况。" },
  { href: "/reading/type-practice", number: "03", title: "题型针对", subtitle: "按题型集中训练", detail: "集中练习填空、判断、选择、匹配和简答题。" },
];

export default function ReadingPracticePage() {
  return <MainLayout>
    <SkillNav skill="reading" />
    <section className="mx-auto max-w-7xl px-4 pb-16 pt-8 lg:px-8">
      <h1 className="mb-6 text-3xl font-bold text-slate-950">阅读练习</h1>
      <div className="practice-options grid gap-5 md:grid-cols-3">
        {items.map(item => item.disabled
          ? <article id="basic" key={item.href} className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-6">
              <span className="text-sm font-semibold text-slate-400">{item.number}</span>
              <h2 className="mt-7 text-2xl font-semibold text-slate-700">{item.title}</h2>
              <p className="mt-2 text-sm font-medium text-slate-500">{item.subtitle}</p>
              <p className="mt-4 min-h-12 text-sm leading-6 text-slate-500">{item.detail}</p>
              <span className="mt-7 inline-block text-sm font-medium text-slate-400">内容整理中</span>
            </article>
          : <Link key={item.href} href={item.href} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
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
