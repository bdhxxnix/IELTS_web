import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, Quotes, Lightbulb, WarningCircle } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "短语库 — 写作备考",
  description: "IELTS 写作短语库 — 按写作功能组织的实用表达。非背诵材料，而是学习工具。",
};

const task1Phrases = [
  { fn: "引入图表", phrases: "The graph illustrates... / The chart presents data on... / The diagram shows the process by which..." },
  { fn: "概述", phrases: "Overall, the most striking feature is... / In general terms, it is clear that... / Broadly speaking, the data reveals..." },
  { fn: "描述趋势", phrases: "rose sharply / experienced a gradual decline / fluctuated around / peaked at / plateaued / levelled off" },
  { fn: "比较数据", phrases: "significantly higher than / roughly comparable to / by far the largest / a negligible difference / more or less the same" },
  { fn: "描述比例", phrases: "accounted for X% / constituted the largest share / represented a mere X% / together comprised / the lion's share" },
  { fn: "排序/流程", phrases: "Initially, / Following this, / Once X has been Y-ed, / The process culminates in / Subsequently," },
  { fn: "方位（地图）", phrases: "to the north of / adjacent to / in the vicinity of / on the outskirts of / running alongside" },
];

const task2Phrases = [
  { fn: "引言", phrases: "In recent years, there has been growing concern about... / The question of whether... has been widely debated." },
  { fn: "给出观点", phrases: "I firmly believe that... / It is my contention that... / I am inclined to think that... / I largely agree with the proposition that..." },
  { fn: "让步", phrases: "Admittedly, there is some truth to... / It is true that... / One cannot dismiss the argument that... / While this is a valid concern..." },
  { fn: "举例", phrases: "For instance, ... / This is exemplified by... / A case in point is... / The experience of [country] illustrates..." },
  { fn: "因果", phrases: "This can be attributed to... / A key contributing factor is... / X stems from... / This has given rise to... / A direct consequence is..." },
  { fn: "提出方案", phrases: "One viable approach would be... / A multi-pronged strategy is needed... / Central to any solution is... / Governments could introduce incentives for..." },
  { fn: "结论", phrases: "In conclusion, ... / On balance, ... / The weight of evidence suggests... / While the issue is complex, I am convinced that..." },
  { fn: "连接观点", phrases: "Furthermore, / By the same token, / Conversely, / More specifically, / This is compounded by..." },
];

export default function PhrasesPage() {
  return (
    <div>
      <Link href="/writing" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回写作资料库
      </Link>
      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-600"><Quotes size={22} weight="duotone" /></div>
        <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">短语库</h1>
      </div>
      <p className="text-sm text-slate-500 text-chinese">按写作功能组织。理解<strong>如何使用</strong>，而非<strong>背诵</strong>。考官识别公式化语言的能力极强。</p>

      {/* Memorisation trap warning */}
      <div className="mt-6 rounded-2xl border border-red-200 bg-red-50/50 p-5">
        <div className="flex gap-2">
          <WarningCircle size={18} weight="fill" className="text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-red-700">背诵陷阱</p>
            <p className="mt-1 text-sm text-slate-600 text-chinese">
              考官培训材料明确要求考官识别并惩罚背诵语言。Band 7+ 的词汇标准要求 'awareness of style and collocation'。
              公式化的背诵语言未能通过此测试——因为它展示的不是意识，而是复制。
            </p>
            <p className="mt-2 text-sm text-slate-600 text-chinese">
              <strong>替代方案：</strong>理解每个短语背后的<strong>语法和搭配模式</strong>。当您理解为什么 'a sharp rise' 正确而 'a strong rise' 不正确时，
              您就能独立生成正确的语言。
            </p>
          </div>
        </div>
      </div>

      {/* Task 1 phrases */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">Task 1 — 图表作文功能短语</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {task1Phrases.map((p, i) => (
            <ScrollReveal key={p.fn} delay={i * 0.05}>
              <Card padding="md">
                <p className="text-xs font-semibold text-blue-600 uppercase mb-2">{p.fn}</p>
                <p className="text-sm text-slate-600 font-mono leading-relaxed">{p.phrases}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Task 2 phrases */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">Task 2 — 议论文功能短语</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {task2Phrases.map((p, i) => (
            <ScrollReveal key={p.fn} delay={i * 0.05}>
              <Card padding="md">
                <p className="text-xs font-semibold text-orange-600 uppercase mb-2">{p.fn}</p>
                <p className="text-sm text-slate-600 font-mono leading-relaxed">{p.phrases}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
