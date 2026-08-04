import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, Star, Lightbulb, WarningCircle } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "问题解决型 Problem & Solution — Task 2",
  description: "IELTS Task 2 问题解决型作文完整指南 — 因果分析、方案对应、范文。含官方 Band 8.5 范文。",
};

export default function ProblemsPage() {
  return (
    <div>
      <Link href="/writing/task2" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回 Task 2 概览
      </Link>
      <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">问题解决型 Problem & Solution</h1>
      <p className="mt-2 text-sm text-slate-500 text-chinese">
        关键词：&quot;What problems does this cause?&quot; · &quot;What can be done?&quot; · &quot;What are the causes and solutions?&quot;
      </p>

      {/* Crucial distinction */}
      <section className="mt-6">
        <Card padding="md" className="border-l-4 border-l-amber-400 bg-amber-50/50">
          <div className="flex gap-2">
            <WarningCircle size={16} weight="fill" className="text-amber-500 flex-shrink-0" />
            <div>
              <h3 className="text-sm font-semibold text-slate-900">关键区分：原因 vs 问题</h3>
              <p className="mt-1 text-sm text-slate-600 text-chinese">
                <strong>Causes</strong> = 为什么会发生（根本原因）<br />
                <strong>Problems</strong> = 导致的负面后果/影响<br />
                <strong>Solutions</strong> = 应对措施<br />
                混淆这些是最常见的 Task Response 错误之一。
              </p>
            </div>
          </div>
        </Card>
      </section>

      {/* Sample */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">范文分析 — 城市过度拥挤</h2>
        <Card padding="lg" className="mt-4">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700 mb-3">
            <Star size={12} weight="fill" /> Band 8.5
          </span>
          <div className="space-y-3">
            {[
              { part: "问题 1 — 住房可负担性危机", content: "在伦敦、纽约、悉尼等城市，房产价格和租金增速远超收入增速。住房自有对普通工薪族遥不可及。" },
              { part: "问题 2 — 基础设施超载", content: "为极少人设计的公共交通系统长期拥挤；医院面临无法管理的病人负荷；水电和废物处理在或超过设计容量运行。" },
              { part: "问题 3 — 生活质量侵蚀", content: "交通拥堵、噪音污染、绿地和亲自然空间减少。与高密度生活相关的焦虑、抑郁和社交隔离率上升。" },
              { part: "方案 1 — 就业去中心化", content: "政府通过税收优惠、基础设施投资和搬迁补助，鼓励企业迁往区域中心。日本'地方创生'政策为迁出东京总部的公司提供大量补贴——是一个有效的模式。" },
              { part: "方案 2 — 高速区域交通", content: "投资连接区域城市与主要城市中心的高速交通基础设施，使工人可以获取就业机会而无需生活在拥挤的大都市。" },
              { part: "方案 3 — 远程办公政策支持", content: "政府通过确保普遍宽带接入和调整远程就业的监管框架，减少对城市就业市场的物理接近需求。" },
            ].map((s) => (
              <div key={s.part} className="rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{s.part}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 text-chinese">{s.content}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Solution-Problem correspondence */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">Band 8+ 关键技巧：方案与问题对应</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-2 px-3 text-xs font-semibold text-slate-500 uppercase">问题</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-slate-500 uppercase">对应方案</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr><td className="py-2 px-3 text-slate-600">住房不可负担</td><td className="py-2 px-3 text-slate-600">激励区域发展 + 建设更多可负担住房</td></tr>
              <tr><td className="py-2 px-3 text-slate-600">交通拥堵</td><td className="py-2 px-3 text-slate-600">投资公共交通 + 拥堵收费 + 远程办公政策</td></tr>
              <tr><td className="py-2 px-3 text-slate-600">工业空气污染</td><td className="py-2 px-3 text-slate-600">更严格的排放法规 + 清洁技术激励</td></tr>
              <tr><td className="py-2 px-3 text-slate-600">青年失业</td><td className="py-2 px-3 text-slate-600">教育改革使技能与市场需求匹配 + 学徒项目</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-slate-400">Band 6 的作文将问题和方案分开罗列；Band 8+ 的作文确保它们相互关联。</p>
      </section>

      {/* Common mistakes */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { mistake: "混淆原因与问题", fix: "原因 = 为什么发生；问题 = 导致了什么负面后果" },
            { mistake: "方案不与所述问题对应", fix: "将每个方案映射到前面识别的问题" },
            { mistake: "不切实际的方案（'政府应禁止所有汽车'）", fix: "提出实际的、渐进的措施" },
            { mistake: "不知道谁应该实施方案", fix: "指定：政府、行业、个人、国际机构" },
            { mistake: "90% 篇幅写问题，10% 写方案", fix: "大致相等或 40/60 的分配最为理想" },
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
