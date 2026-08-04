import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, GraduationCap, Lightbulb } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "语法库 — 写作备考",
  description: "IELTS 写作高分语法模式 — 关系从句、被动语态、分词从句、倒装、名词化等。",
};

const grammarPatterns = [
  {
    pattern: "关系从句 Relative Clauses",
    band: "Band 7+ 必备",
    task1: "The youngest group, which started at 70%, saw the most modest increase.",
    task2: "Governments that invest in public transport tend to see lower congestion levels.",
  },
  {
    pattern: "被动语态 Passive Voice",
    band: "流程图/地图必备",
    task1: "The bricks are then transferred to a kiln, where they are fired at high temperatures.",
    task2: "Stricter regulations must be imposed if emissions are to be reduced.",
  },
  {
    pattern: "分词从句 Participle Clauses",
    band: "Band 8+ 简洁性",
    task1: "Having risen sharply between 2005 and 2015, the figure then plateaued.",
    task2: "Faced with mounting evidence, policymakers have begun to acknowledge the urgency of climate action.",
  },
  {
    pattern: "倒装 Inversion",
    band: "Band 8+ 复杂性",
    task1: "Not only did the figure for food increase, but it also remained dominant throughout.",
    task2: "Only by addressing the root causes can we hope to solve this problem.",
  },
  {
    pattern: "名词化 Nominalisation",
    band: "Band 8+ 学术风格",
    task1: "The introduction of renewable energy sources led to a diversification of the energy mix.",
    task2: "The implementation of stricter environmental regulations has resulted in a significant reduction of industrial emissions.",
  },
  {
    pattern: "条件句 Conditionals",
    band: "Band 7+ 论证",
    task1: "If current trends continue, the figure is projected to reach 90% by 2030.",
    task2: "Were the government to invest more in public transport, congestion would be substantially reduced.",
  },
  {
    pattern: "强调句 Cleft Sentences",
    band: "Band 8+ 强调",
    task1: "What is most striking is the convergence between the oldest and youngest age groups.",
    task2: "It is the government that bears the primary responsibility for addressing this issue.",
  },
  {
    pattern: "让步从句 Concessive Clauses",
    band: "Band 7+ 平衡",
    task1: "While all age groups experienced growth, the pace of change varied considerably.",
    task2: "Although technology has brought undeniable benefits, its impact on social interaction remains a cause for concern.",
  },
  {
    pattern: "模糊限制语 Hedging",
    band: "Band 8+ 学术谨慎",
    task1: "This would seem to suggest that the trend is likely to continue in the foreseeable future.",
    task2: "It could be argued that the benefits of globalization have not been evenly distributed.",
  },
];

const bandProgression = [
  { band: "Band 6", description: "简单句 + 复杂句混合。复杂句尝试但准确度降低。基本时态控制。错误存在但意义通常清晰。" },
  { band: "Band 7", description: "多种复杂结构。频繁无错误的句子。良好控制，少数错误持续。部分不太常见结构的使用。" },
  { band: "Band 8", description: "广泛的结构范围。大多数句子无错误。灵活性——能用语法表达任何想法。错误为偶尔的疏忽，非系统性差距。" },
  { band: "Band 9", description: "完全灵活。结构用于效果，非仅为多样性。错误罕见且轻微。读起来像高度胜任的母语者（或接近母语者）的作品。" },
];

export default function GrammarPage() {
  return (
    <div>
      <Link href="/writing" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回写作资料库
      </Link>
      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-600"><GraduationCap size={22} weight="duotone" /></div>
        <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">语法库</h1>
      </div>
      <p className="text-sm text-slate-500 text-chinese">高分语法模式，附雅思真实范例。语法服务于清晰度——正确的结构表达正确的想法。</p>

      {/* Grammar Patterns */}
      <div className="mt-10 space-y-4">
        {grammarPatterns.map((g, i) => (
          <ScrollReveal key={g.pattern} delay={i * 0.05}>
            <Card padding="lg">
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-base font-semibold text-slate-900">{g.pattern}</h3>
                <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-600">{g.band}</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-xs text-slate-400 mb-1">Task 1 范例</p>
                  <p className="text-sm text-blue-600 font-mono">{g.task1}</p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-xs text-slate-400 mb-1">Task 2 范例</p>
                  <p className="text-sm text-blue-600 font-mono">{g.task2}</p>
                </div>
              </div>
            </Card>
          </ScrollReveal>
        ))}
      </div>

      {/* Band Progression */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">语法进步路径</h2>
        <div className="mt-4 space-y-3">
          {bandProgression.map((b) => (
            <Card key={b.band} padding="md" className="border-l-4 border-l-blue-400">
              <h3 className="text-sm font-semibold text-blue-600">{b.band}</h3>
              <p className="mt-1 text-sm text-slate-600 text-chinese">{b.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <div className="mt-12 rounded-2xl border border-blue-200 bg-blue-50/50 p-6">
        <div className="flex gap-3">
          <Lightbulb size={22} weight="duotone" className="text-blue-500 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-semibold text-slate-900">核心原则：语法服务清晰</h3>
            <p className="mt-2 text-sm text-slate-600 text-chinese">
              目标不是炫耀你知道的每一种结构，而是用<strong>正确的结构</strong>表达你想说的想法。
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 text-sm">
              <div><span className="text-slate-400">想表达对比？</span> → 让步从句: &quot;While X..., Y...&quot;</div>
              <div><span className="text-slate-400">想表达强调？</span> → 强调句: &quot;What is most striking is...&quot;</div>
              <div><span className="text-slate-400">想描述过程？</span> → 被动语态: &quot;The bricks are then fired...&quot;</div>
              <div><span className="text-slate-400">想提出假设？</span> → 条件句: &quot;If governments were to..., then...&quot;</div>
              <div><span className="text-slate-400">想显示因果？</span> → 分词: &quot;Having risen sharply, the figure then...&quot;</div>
              <div><span className="text-slate-400">想学术谨慎？</span> → 模糊限制语: &quot;This may suggest that...&quot;</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
