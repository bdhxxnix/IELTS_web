import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import {
  CaretLeft, Star, Lightbulb, WarningCircle, Pencil,
  ChatCircleDots, Scales, Question, ArrowsLeftRight, TrendUp,
} from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "Task 2 — 议论文",
  description: "IELTS Writing Task 2 完整指南 — 7种题型，含官方范文分析、论证结构、高分词汇和语法模式。",
};

const questionTypes = [
  { href: "/writing/task2/opinion", label: "观点型 Opinion", icon: Lightbulb, color: "blue", desc: "明确立场，贯穿全文，一贯辩护", keyword: "To what extent do you agree or disagree?" },
  { href: "/writing/task2/discussion", label: "讨论型 Discussion", icon: ChatCircleDots, color: "blue", desc: "公正呈现双方观点，给出自己的意见", keyword: "Discuss both views and give your opinion." },
  { href: "/writing/task2/advantages-disadvantages", label: "优劣势型 Adv & Disadv", icon: Scales, color: "blue", desc: "平衡分析利弊，评估净效果", keyword: "What are the advantages and disadvantages?" },
  { href: "/writing/task2/problems-solutions", label: "问题解决型 Problem & Solution", icon: Question, color: "blue", desc: "识别因果，提出对应的解决方案", keyword: "What problems does this cause? What can be done?" },
  { href: "/writing/task2/two-part", label: "双问题型 Two-Part", icon: ArrowsLeftRight, color: "blue", desc: "回答两个问题，平衡处理", keyword: "Why is this? What measures can be taken?" },
  { href: "/writing/task2/outweigh", label: "权衡型 Outweigh", icon: TrendUp, color: "blue", desc: "比较利弊，用标准论证何者更重", keyword: "Do the advantages outweigh the disadvantages?" },
  { href: "/writing/task2/positive-negative", label: "正负面型 P/N", icon: Scales, color: "blue", desc: "评估趋势/发展的正面与负面影响", keyword: "Is this a positive or negative development?" },
];

export default function Task2HubPage() {
  return (
    <div>
      <Link href="/writing" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回写作资料库
      </Link>

      <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">Task 2 — 议论文</h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-500 text-chinese">
        Task 2 占总分的 <strong>2/3</strong>，需要 40 分钟内写一篇至少 250 词的议论文。
        四项评分标准：Task Response, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy。
      </p>

      {/* Scoring reminder */}
      <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/50 p-5">
        <div className="flex gap-2">
          <Star size={18} weight="fill" className="text-amber-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm leading-relaxed text-slate-600 text-chinese">
            <strong>权重提醒：</strong>Task 2 分数 = (Task 1 × 1 + Task 2 × 2) ÷ 3。弱 Task 2 比弱 Task 1 的伤害大两倍。备考时间分配也应反映这点。
          </p>
        </div>
      </div>

      {/* Question Types */}
      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {questionTypes.map((t, i) => (
          <ScrollReveal key={t.href} delay={i * 0.06}>
            <Link href={t.href} className="group block">
              <Card hover padding="lg" className="h-full">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500 group-hover:bg-orange-100 transition-colors">
                    <t.icon size={24} weight="duotone" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-semibold text-slate-900 group-hover:text-orange-600 transition-colors">{t.label}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500 text-chinese">{t.desc}</p>
                    <p className="mt-2 text-xs text-slate-400 italic">&quot;{t.keyword}&quot;</p>
                  </div>
                </div>
              </Card>
            </Link>
          </ScrollReveal>
        ))}
      </div>

      {/* Universal advice */}
      <div className="mt-12 rounded-2xl border border-blue-200 bg-blue-50/50 p-6">
        <div className="flex gap-3">
          <Lightbulb size={22} weight="duotone" className="text-blue-500 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-semibold text-slate-900">适用于所有题型的通用建议</h3>
            <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-600 text-chinese">
              <li>1. 前 5 分钟列提纲——确定立场、2-3个分论点、每个分论点的例证</li>
              <li>2. 每个主体段遵循 PEEL：Point → Explain → Example → Link</li>
              <li>3. 立场必须从引言到结论保持一致</li>
              <li>4. 不要背诵模板开头——考官能识别，这会被扣分</li>
              <li>5. 发展观点 &gt; 罗列观点。2 个充分发展的论点优于 4 个浅尝辄止的论点</li>
              <li>6. 留 3-5 分钟检查语法和拼写</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
