import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/shared/Card";
import { SampleCard } from "@/components/writing/SampleCard";
import { CaretLeft, Lightbulb, WarningCircle, Table } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "表格 Table — Task 1",
  description: "IELTS Task 1 表格完整指南 — 官方范文、数据选择、高效比较。含 IDP 官方范文。",
};

export default function TablePage() {
  return (
    <div>
      <Link href="/writing/task1" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回 Task 1 概览
      </Link>
      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600"><Table size={22} weight="duotone" /></div>
        <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">表格 Table</h1>
      </div>
      <p className="text-sm text-slate-500 text-chinese">表格数据量最大，选择能力最关键。核心能力：识别模式、比较行列、避免'流水账'。</p>

      {/* ===== IDP SAMPLE ===== */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">官方范文 — GP 预约就诊 (IDP Official Sample)</h2>
        <SampleCard
          band="Official Sample"
          bandLevel={8}
          source="IDP IELTS India"
          sourceUrl="https://ieltsidpindia.com/prepare/ielts-academic-writing-task-1"
          prompt="The table below shows General Practice (GP) appointment attendance in the United Kingdom over six days in January 2020.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant."
          examinerNote="这篇表格范文的核心技巧：没有逐日描述每个数据，而是提取了三个关键模式——预约量在周中激增、出席率相对稳定、缺席率保持在低个位数——并用具体数据作为支撑。这是从'数据报告'到'数据分析'的提升。"
        >
          <div className="mb-4 rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">GP Appointment Attendance — UK, January 2020</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-slate-200 text-left">
                    <th className="py-2 pr-4 text-xs font-semibold text-slate-500">Day</th>
                    <th className="py-2 pr-4 text-xs font-semibold text-slate-500 text-right">Appointments</th>
                    <th className="py-2 pr-4 text-xs font-semibold text-slate-500 text-right">Attended</th>
                    <th className="py-2 text-xs font-semibold text-slate-500 text-right">Missed</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr><td className="py-2 pr-4 font-medium text-slate-700">Sunday 5th</td><td className="py-2 pr-4 text-right text-slate-600">5,710</td><td className="py-2 pr-4 text-right text-green-600">87%</td><td className="py-2 text-right text-red-500">6%</td></tr>
                  <tr><td className="py-2 pr-4 font-medium text-slate-700">Monday 6th</td><td className="py-2 pr-4 text-right text-slate-600">1,385,000</td><td className="py-2 pr-4 text-right text-green-600">91%</td><td className="py-2 text-right text-red-500">4%</td></tr>
                  <tr><td className="py-2 pr-4 font-medium text-slate-700">Tuesday 7th</td><td className="py-2 pr-4 text-right text-slate-600">1,174,000</td><td className="py-2 pr-4 text-right text-green-600">90%</td><td className="py-2 text-right text-red-500">5%</td></tr>
                  <tr><td className="py-2 pr-4 font-medium text-slate-700">Wednesday 8th</td><td className="py-2 pr-4 text-right text-slate-600">1,218,000</td><td className="py-2 pr-4 text-right text-green-600">91%</td><td className="py-2 text-right text-red-500">4%</td></tr>
                  <tr><td className="py-2 pr-4 font-medium text-slate-700">Thursday 9th</td><td className="py-2 pr-4 text-right text-slate-600">1,208,000</td><td className="py-2 pr-4 text-right text-green-600">91%</td><td className="py-2 text-right text-red-500">3%</td></tr>
                  <tr><td className="py-2 pr-4 font-medium text-slate-700">Friday 10th</td><td className="py-2 pr-4 text-right text-slate-600">1,173,000</td><td className="py-2 pr-4 text-right text-green-600">91%</td><td className="py-2 text-right text-red-500">5%</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <p>
            <strong>引言：</strong>The table presents data on the number of GP appointments made in the United Kingdom over six consecutive days in January 2020, along with the percentages of appointments attended and missed.
          </p>
          <p>
            <strong>概述：</strong>Overall, the highest number of GP appointments was recorded on Monday, while Sunday had by far the fewest. Attendance rates remained relatively stable across all six days, consistently exceeding 85%.
          </p>
          <p>
            <strong>正文 1 — 预约量变化：</strong>The volume of appointments varied dramatically across the week. Monday saw the highest figure at 1,385,000, followed closely by Wednesday (1,218,000), Thursday (1,208,000), Tuesday (1,174,000), and Friday (1,173,000). In stark contrast, Sunday recorded only 5,710 appointments — less than 0.5% of Monday&apos;s total. This pattern reflects the fact that most GP surgeries are closed or operate reduced hours on Sundays.
          </p>
          <p>
            <strong>正文 2 — 出席率与缺席率：</strong>Despite the enormous variation in appointment numbers, attendance rates were remarkably consistent. From Monday to Friday, the proportion of patients attending their appointments ranged narrowly from 90% to 91%. Sunday recorded a slightly lower attendance rate of 87%. Missed appointments remained low across the period, ranging from 3% on Thursday to 5% on Tuesday and Friday.
          </p>
        </SampleCard>
      </section>

      {/* Table Strategy */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">表格应对策略</h2>
        <div className="mt-4 space-y-4">
          {[
            { step: 1, title: "阅读结构", desc: "理解行和列的标题——每行代表什么？每列代表什么？单位是什么？" },
            { step: 2, title: "扫描极值", desc: "找出最高值、最低值、最大差距、最一致/最不一致的行或列。" },
            { step: 3, title: "识别模式", desc: "哪些行趋势一致？哪些列有相似的数据特征？按行分析还是按列分析？" },
            { step: 4, title: "形成概述", desc: "根据以上观察形成概述——最重要的 1-2 个总体发现。" },
            { step: 5, title: "选择数据", desc: "选择 4-6 个最有意义的数据点。18 个单元格的表格 ≠ 18 个描述值。" },
          ].map((s) => (
            <Card key={s.step} padding="md" className="flex gap-4">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600 text-sm font-bold">{s.step}</div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{s.title}</p>
                <p className="mt-1 text-sm text-slate-500 text-chinese">{s.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Key expressions */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">表格范文关键表达</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { title: "极值对比", items: "by far the fewest / in stark contrast / less than 0.5% of / the highest figure at..." },
            { title: "稳定/范围", items: "ranged narrowly from X to Y / remarkably consistent / relatively stable across / remained low" },
            { title: "成对比较", items: "followed closely by / respectively / despite the enormous variation in X, Y were..." },
            { title: "模式总结", items: "This pattern reflects the fact that... / Despite..., ...were remarkably consistent" },
          ].map((v) => (
            <Card key={v.title} padding="md">
              <h3 className="text-sm font-semibold text-slate-900">{v.title}</h3>
              <p className="mt-2 text-sm text-slate-600 font-mono">{v.items}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { mistake: "逐行描述每个数据", fix: "只选择最重要的数据点（极值、模式、异常值）" },
            { mistake: "没有概述——只报告数据", fix: "在开始描述之前，先陈述最重要的总体模式" },
            { mistake: "随机选数据，缺乏逻辑", fix: "解释为什么选择这些数据点（极值、模式、异常值）" },
            { mistake: "忽略单位", fix: "表格常使用混合单位——仔细阅读标签，确保正确描述" },
          ].map((m, i) => (
            <Card key={i} padding="md" className="border-l-4 border-l-red-300">
              <div className="flex gap-2">
                <WarningCircle size={16} weight="fill" className="text-red-400 flex-shrink-0 mt-0.5" />
                <div><p className="text-sm font-medium text-red-700">{m.mistake}</p><p className="mt-1 text-xs text-slate-500 text-chinese"><strong>改正：</strong>{m.fix}</p></div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
