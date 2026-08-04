import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, WarningCircle, ArrowUp } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "常见错误 — 写作备考",
  description: "IELTS 写作各分数段常见错误 — Band 5→6, 6→7, 7→8 的问题和修正方法。",
};

const bandMistakes = [
  {
    from: "5", to: "6",
    fixes: [
      { issue: "立场不清晰或缺失 (T2)", fix: "在引言中陈述立场并在全文中保持" },
      { issue: "没有概述 (T1)", fix: "总是包含 1-2 句概述，描述主要趋势/模式" },
      { issue: "无段落划分", fix: "使用段落——每个段落一个中心观点" },
      { issue: "用词有限、重复、非正式", fix: "为核心 T1/T2 词汇学习 3-5 个同义词；使用学术替代词" },
      { issue: "只有简单句", fix: "用 'which', 'because', 'although', 'while' 连接观点" },
    ],
  },
  {
    from: "6", to: "7",
    fixes: [
      { issue: "观点存在但未充分发展", fix: "用具体推理和例子延伸每个主要观点" },
      { issue: "概述存在但薄弱或模糊", fix: "使概述具体——提及实际趋势/模式，而非仅说'有差异'" },
      { issue: "连接词机械使用", fix: "变化连接方式：使用引用、逻辑连接词和段落结构" },
      { issue: "尝试但不常见词汇时常不准确", fix: "使用前验证搭配和用法；不要猜测" },
      { issue: "复杂句有错误", fix: "在增加更多变化之前，先专注于复杂句的准确性" },
    ],
  },
  {
    from: "7", to: "8",
    fixes: [
      { issue: "部分处理更全面，部分更浅", fix: "确保对所有部分的平衡处理" },
      { issue: "主要观点延伸但部分泛化", fix: "用具体推理和例子替代泛化陈述" },
      { issue: "连接词恰当但偶尔引人注目", fix: "追求'不可见'的衔接——读者不应注意到机制" },
      { issue: "缺少'tada'因素——词汇充分但不'炫'", fix: "自然使用精确、复杂的词汇：'exacerbate' 不是 'make worse'" },
      { issue: "有复杂结构但范围不广", fix: "添加：倒装、强调句、分词从句、名词化" },
    ],
  },
];

const top10Mistakes = [
  "T1: 缺失或薄弱的概述（T1 TA &lt; 7 的最常见原因）",
  "T1: 描述每个数据点而非选择关键特征",
  "T1: 时间敏感数据时态使用错误",
  "T1: 趋势陈述无数据支持",
  "T1: 引言中照抄题目",
  "T2: 未回答问题的所有部分（T2 TR &lt; 7 的最常见原因）",
  "T2: 立场不清晰或不一致",
  "T2: 泛泛而谈——只有主张没有支撑",
  "T2: 背诵的引言和结论",
  "T2: 词汇野心过度——使用'impressive'词汇但用错",
];

export default function CommonMistakesPage() {
  return (
    <div>
      <Link href="/writing" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回写作资料库
      </Link>
      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-600"><WarningCircle size={22} weight="duotone" /></div>
        <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">常见错误</h1>
      </div>
      <p className="text-sm text-slate-500 text-chinese">了解各分数段之间的区别，这样你就能针对自己的具体弱点。来自官方考官报告。</p>

      {/* Top 10 */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">Band 5-8 最常见的 10 个错误</h2>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {top10Mistakes.map((m, i) => (
            <Card key={i} padding="md" className="flex gap-2 text-sm text-slate-600 text-chinese">
              <span className="text-red-400 font-bold flex-shrink-0">{i + 1}.</span>
              <span dangerouslySetInnerHTML={{ __html: m }} />
            </Card>
          ))}
        </div>
      </section>

      {/* Band progression */}
      {bandMistakes.map((b) => (
        <section key={b.from} className="mt-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-600">Band {b.from}</span>
            <ArrowUp size={16} className="text-slate-400" />
            <span className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-600">Band {b.to}</span>
          </div>
          <div className="grid gap-3">
            {b.fixes.map((f, i) => (
              <ScrollReveal key={i} delay={i * 0.06}>
                <Card padding="md" className="border-l-4 border-l-orange-300">
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-red-700">{f.issue}</p>
                      <p className="mt-1 text-sm text-green-700 text-chinese"><strong>修正：</strong>{f.fix}</p>
                    </div>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
