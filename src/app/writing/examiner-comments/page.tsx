import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, ChatCircleDots, Star, WarningCircle } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "考官点评 — 写作备考",
  description: "IELTS 写作考官评语汇总 — 真实考官称赞与批评模式，理解评分逻辑。",
};

const praisePatterns = [
  { criteria: "Task Achievement (T1)", patterns: "清晰概述 · 关键特征精选 · 无无关细节 · 数据充分延伸" },
  { criteria: "Task Response (T2)", patterns: "立场清晰一贯 · 所有问题部分都回应 · 观点充分延伸和支持 · 有细微差别的立场" },
  { criteria: "Coherence & Cohesion", patterns: "衔接不引人注意 · 段落管理巧妙 · 逻辑顺序 · 引用使用恰当" },
  { criteria: "Lexical Resource", patterns: "自然复杂的控制 · 巧妙使用不常见词汇 · 搭配意识强 · 同义词使用有效" },
  { criteria: "Grammatical Range", patterns: "结构范围广 · 多数句子无错误 · 灵活多变 · 时态控制好" },
];

const criticismPatterns = [
  { criteria: "Task Achievement (T1)", patterns: "没有清晰概述（上限 Band 5-6）· 数据过载 · 关键特征遗漏 · 机械的数据报告" },
  { criteria: "Task Response (T2)", patterns: "立场不清或漂移 · 部分问题遗漏 · 泛泛而谈· 无关内容 · 重复而非发展" },
  { criteria: "Coherence & Cohesion", patterns: "连接词机械使用 · 基本连接词过度使用 · 缺乏逻辑段落 · 引用草率" },
  { criteria: "Lexical Resource", patterns: "词汇不准 · 搭配错误 · 拼写错误 · 词汇重复 · 野心过度（'impressive'词用错）" },
  { criteria: "Grammatical Range", patterns: "时态混乱 · 复杂句错误 · 冠词错误持续 · 介词错误 · 逗号拼接" },
];

const petPeeves = [
  "The graph tells us... — 图表不'tell'，它 'illustrates', 'shows', 'presents data on'",
  "No data — 陈述趋势但没有支持数字，只完成了工作的一半",
  "In a nutshell — 对学术写作来说过于非正式",
  "Personal commentary — 'I think this is a very interesting graph' = 无关",
  "Explaining WHY — 'This happened because of the economic crisis' = Task 2 的领域",
  "Copying the prompt — 考官能立刻识别复制短语；会从字数中扣除",
  "Memorised introductions — 'In this modern era of globalization...' 考官能即刻识别模板",
  "Fake statistics — 'According to a recent survey, 75% of people...' 如果你没有读过那个调查，不要引用",
  "Questions in the essay — 'So what can be done about this problem?' 反问句在学术写作中效果很弱",
  "Thesaurus abuse — 'The deleterious and pernicious ramifications...' 不如直接说 'harmful effects'",
];

export default function ExaminerCommentsPage() {
  return (
    <div>
      <Link href="/writing" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回写作资料库
      </Link>
      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-600"><ChatCircleDots size={22} weight="duotone" /></div>
        <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">考官点评</h1>
      </div>
      <p className="text-sm text-slate-500 text-chinese">汇总自官方 Cambridge IELTS 书籍、British Council 和 IDP 的考官评语。理解考官真正看重和惩罚的是什么。</p>

      {/* Praise */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">考官一致称赞的模式</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {praisePatterns.map((p, i) => (
            <ScrollReveal key={p.criteria} delay={i * 0.06}>
              <Card padding="md" className="border-l-4 border-l-green-300">
                <div className="flex gap-2 mb-2">
                  <Star size={16} weight="fill" className="text-green-500 flex-shrink-0" />
                  <h3 className="text-sm font-semibold text-slate-900">{p.criteria}</h3>
                </div>
                <p className="text-sm text-slate-600 text-chinese">{p.patterns}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Criticism */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">考官一致批评的模式</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {criticismPatterns.map((c, i) => (
            <ScrollReveal key={c.criteria} delay={i * 0.06}>
              <Card padding="md" className="border-l-4 border-l-red-300">
                <div className="flex gap-2 mb-2">
                  <WarningCircle size={16} weight="fill" className="text-red-400 flex-shrink-0" />
                  <h3 className="text-sm font-semibold text-slate-900">{c.criteria}</h3>
                </div>
                <p className="text-sm text-slate-600 text-chinese">{c.patterns}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Pet Peeves */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">考官的'雷区'</h2>
        <p className="mt-2 text-sm text-slate-500 text-chinese">来自考官培训材料和已发布的指导（非官方但广泛记录）</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {petPeeves.map((p, i) => (
            <Card key={i} padding="md" className="text-sm text-slate-600 text-chinese">
              {p}
            </Card>
          ))}
        </div>
      </section>

      {/* Key themes */}
      <div className="mt-12 rounded-2xl border border-blue-200 bg-blue-50/50 p-6">
        <h3 className="text-base font-semibold text-slate-900">来自考官评语的四个反复出现的主题</h3>
        <ol className="mt-3 space-y-2 text-sm text-slate-600 text-chinese">
          <li><strong>1. 概述决定成败 (T1)：</strong>缺失或薄弱的概述将 TA 限制在 Band 6。清晰有效的概述打开 Band 7+ 之路。</li>
          <li><strong>2. 选择 vs 穷举：</strong>Band 5-6 考生试图描述一切。Band 8-9 考生自信地选择重要的并忽略其余的。</li>
          <li><strong>3. 发展区分 Band 7 与 Band 8+ (T2)：</strong>陈述观点 = Band 6。解释观点 = Band 7。用特定推理和例子延伸观点 = Band 8+。</li>
          <li><strong>4. 自然衔接 vs 机械衔接：</strong>Band 5-6 = 机械使用 'Firstly... Secondly... Moreover...'。Band 8-9 = 用引用、逻辑连接词和段落结构引导读者，无公式化标志。</li>
        </ol>
      </div>
    </div>
  );
}
