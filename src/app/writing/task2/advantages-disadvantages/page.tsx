import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, Star, Lightbulb, WarningCircle } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "优劣势型 Adv & Disadv — Task 2",
  description: "IELTS Task 2 优劣势型作文完整指南 — 平衡分析、论证结构、范文。含官方 Band 8.0 范文。",
};

export default function AdvantagesPage() {
  return (
    <div>
      <Link href="/writing/task2" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回 Task 2 概览
      </Link>
      <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">优劣势型 Adv & Disadv</h1>
      <p className="mt-2 text-sm text-slate-500 text-chinese">
        关键词：&quot;What are the advantages and disadvantages?&quot; · &quot;Do the advantages outweigh the disadvantages?&quot;（后者见权衡型）
      </p>

      {/* Sample */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">范文分析 — 在家办公</h2>
        <Card padding="lg" className="mt-4">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700 mb-3">
            <Star size={12} weight="fill" /> Band 8.0
          </span>
          <div className="space-y-3">
            {[
              { part: "优势 1", content: "灵活性与自主权——员工可按个人节奏安排工作日，不必遵循机构规定的时间。" },
              { part: "优势 2", content: "消除通勤——大型城市员工每天节省2+小时，可重新分配到运动、家庭或休闲。通勤减少还有环境效益。" },
              { part: "优势 3", content: "扩大人才库——雇主不再受地理约束，可招募全球最佳人才。对就业机会有限的地区居民尤为有益。" },
              { part: "劣势 1", content: "社交隔离——非正式交谈、共同目标的友情、通过观察学习的指导——这些日常互动是真正的损失。" },
              { part: "劣势 2", content: "工作与生活界限模糊——当办公室总是触手可及时，工作日倾向于无限延长。许多远程工作者报告比通勤时更长的工时和更大的脱离困难。" },
              { part: "劣势 3", content: "创意协作受限——头脑风暴、白板解决问题和在走廊偶遇中产生的创新，难以在视频通话中复制。可能对组织创造力产生长期影响。" },
            ].map((s) => (
              <div key={s.part} className="rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{s.part}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 text-chinese">{s.content}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-400">
            <strong>亮点：</strong>每个点都从多个利益相关者角度考虑（员工、雇主、社会/环境），且有因果解释而不仅是断言。
          </p>
        </Card>
      </section>

      {/* Key lessons */}
      <div className="mt-12 rounded-2xl border border-blue-200 bg-blue-50/50 p-6">
        <div className="flex gap-3">
          <Lightbulb size={22} weight="duotone" className="text-blue-500 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-semibold text-slate-900">核心要点</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-600 text-chinese">
              <li>1. 不要只是罗列——每个点都要有推理和例子充分展开</li>
              <li>2. 2个充分发展的优势 + 2个充分发展的劣势 &gt; 5个浅层罗列</li>
              <li>3. 考虑多个利益相关者——对一方的优势可能对另一方是劣势</li>
              <li>4. 在结论中评估哪一方更强（如果题目要求'是否压倒'）</li>
              <li>5. 用 'On balance...' / 'The advantages appear to outweigh...' 来表明判断</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
