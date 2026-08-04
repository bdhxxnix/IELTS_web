import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, Star, Lightbulb, WarningCircle, ChartLine } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "折线图 Line Graph — Task 1",
  description: "IELTS Task 1 折线图完整指南 — 范文分析、趋势词汇、语法模式、常见错误。含官方 Band 8.5 范文。",
};

const trendVocabulary = {
  upward: [
    { word: "rose / increased / grew", intensity: "中性", example: "Internet usage rose steadily." },
    { word: "climbed / soared / surged", intensity: "强", example: "The figure surged after 2015." },
    { word: "rocketed / shot up", intensity: "极强", example: "Exports rocketed in the final quarter." },
  ],
  downward: [
    { word: "fell / declined / decreased", intensity: "中性", example: "Coal consumption declined gradually." },
    { word: "dropped / plunged / slumped", intensity: "强", example: "The rate plunged to a record low." },
    { word: "plummeted", intensity: "极强", example: "Sales plummeted following the recall." },
  ],
  stable: [
    { word: "remained stable / steady", intensity: "—", example: "The figure remained stable at around 50%." },
    { word: "levelled off / plateaued", intensity: "—", example: "Growth levelled off after 2015." },
    { word: "fluctuated / hovered around", intensity: "—", example: "Prices fluctuated throughout the period." },
  ],
  adverbs: [
    { word: "sharply / steeply / dramatically", meaning: "快速、剧烈变化" },
    { word: "gradually / steadily", meaning: "缓慢、稳定变化" },
    { word: "marginally / slightly", meaning: "微小变化" },
    { word: "considerably / significantly", meaning: "显著变化" },
    { word: "exponentially", meaning: "指数级增长" },
  ],
};

const sampleAnalysis = {
  title: "互联网使用按年龄组 (2000-2020)",
  source: "基于 Cambridge IELTS 官方练习材料",
  band: "8.5",
  overview: "四条线的折线图，展示欧洲某国家四个年龄组 2000-2020 年每日互联网使用比例。",
  structure: [
    { part: "概述 (Overview)", content: "所有年龄组互联网使用均上升，但幅度差异巨大。最年轻与最年长组之间的差距从 65 个百分点缩小到 35 个百分点。" },
    { part: "正文 1 — 年轻组", content: "16-24岁 和 25-44岁：高起点（~70% 和 ~55%），稳定增长，2015年后趋于平稳（~98% 和 ~95%）。关键特征：差距从 ~15% 缩小到 ~3%。" },
    { part: "正文 2 — 年长组", content: "45-64岁 和 65+岁：低起点（~20% 和 ~5%），但增长最快。65+岁增长12倍至 ~60%。关键特征：陡峭增长曲线，但仍为最低组。" },
  ],
  examinerPraise: [
    "概述清晰，不局限于'所有数据都上升'",
    "数据分组巧妙——年轻组、年长组各自合并",
    "词汇精准：'convergence', 'plateaued', 'proportional increase'",
    "关键特征被选择性地突出，非机械罗列",
  ],
  examinerCriticism: [
    "有一处时态错误（关于未来预测的表述）",
    "'dramatically' 一词在相邻句子中重复使用",
  ],
};

export default function LineGraphPage() {
  return (
    <div>
      <Link href="/writing/task1" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回 Task 1 概览
      </Link>

      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
          <ChartLine size={22} weight="duotone" />
        </div>
        <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">折线图 Line Graph</h1>
      </div>
      <p className="text-sm text-slate-500 text-chinese">
        雅思 Task 1 最高频题型。核心能力：描述时间变化趋势、比较不同类别、选择关键转折点。
      </p>

      {/* Sample Analysis */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">官方范文分析</h2>
        <Card padding="lg" className="mt-4">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700">
              <Star size={12} weight="fill" /> Band {sampleAnalysis.band}
            </span>
            <span className="text-xs text-slate-400">{sampleAnalysis.source}</span>
          </div>
          <h3 className="text-base font-semibold text-slate-900">{sampleAnalysis.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 text-chinese">{sampleAnalysis.overview}</p>

          <div className="mt-5 space-y-3">
            {sampleAnalysis.structure.map((s) => (
              <div key={s.part} className="rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{s.part}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 text-chinese">{s.content}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-green-200 bg-green-50/50 p-4">
              <p className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-2">考官称赞</p>
              <ul className="space-y-1.5">
                {sampleAnalysis.examinerPraise.map((p, i) => (
                  <li key={i} className="flex gap-2 text-sm text-slate-600 text-chinese">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-400" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
              <p className="text-xs font-semibold text-amber-700 uppercase tracking-wider mb-2">考官批评</p>
              <ul className="space-y-1.5">
                {sampleAnalysis.examinerCriticism.map((p, i) => (
                  <li key={i} className="flex gap-2 text-sm text-slate-600 text-chinese">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber-400" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      </section>

      {/* Trend Vocabulary */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">趋势词汇库</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          {/* Upward + Downward */}
          <Card padding="lg">
            <h3 className="text-sm font-semibold text-green-700 mb-3">上升趋势</h3>
            <div className="space-y-2">
              {trendVocabulary.upward.map((v) => (
                <div key={v.word} className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-800">{v.word}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">{v.intensity}</span>
                  </div>
                </div>
              ))}
            </div>
            <h3 className="text-sm font-semibold text-red-700 mt-4 mb-3">下降趋势</h3>
            <div className="space-y-2">
              {trendVocabulary.downward.map((v) => (
                <div key={v.word} className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-800">{v.word}</span>
                  <span className="text-xs text-slate-400">{v.intensity}</span>
                </div>
              ))}
            </div>
          </Card>
          {/* Stable + Adverbs */}
          <Card padding="lg">
            <h3 className="text-sm font-semibold text-slate-700 mb-3">稳定/波动</h3>
            <div className="space-y-2">
              {trendVocabulary.stable.map((v) => (
                <div key={v.word} className="text-sm">
                  <span className="font-medium text-slate-800">{v.word}</span>
                  <p className="text-xs text-slate-500 mt-0.5">{v.example}</p>
                </div>
              ))}
            </div>
            <h3 className="text-sm font-semibold text-slate-700 mt-4 mb-3">变化速率</h3>
            <div className="space-y-1.5">
              {trendVocabulary.adverbs.map((v) => (
                <div key={v.word} className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-800">{v.word}</span>
                  <span className="text-xs text-slate-400">{v.meaning}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* Grammar Patterns */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">高分语法模式</h2>
        <div className="mt-4 space-y-3">
          {[
            { pattern: "There + be + 名词短语", example: "There was a sharp rise in internet usage among the 65+ age group.", zh: "用于客观描述变化，避免以'人'为主语。" },
            { pattern: "主语 + 动词 + 副词", example: "Internet usage among 16-24 year-olds rose steadily throughout the period.", zh: "最常用的趋势描述结构。精确选择副词。" },
            { pattern: "时间 + seeing/witnessing", example: "The period from 2010 to 2015 saw the most dramatic growth.", zh: "高级表达，将时间段作为主语，增加句式多样性。" },
            { pattern: "分词从句 (Participle Clause)", example: "Having risen sharply between 2005 and 2015, the figure then plateaued.", zh: "Band 8+ 特征，压缩信息，避免重复主语。" },
            { pattern: "Starting at / Peaking at", example: "Starting at approximately 70% in 2000, the figure peaked at 98% before levelling off.", zh: "高效描述起点、终点和高点。" },
          ].map((g, i) => (
            <ScrollReveal key={g.pattern} delay={i * 0.08}>
              <Card padding="md">
                <p className="text-sm font-semibold text-slate-900">{g.pattern}</p>
                <p className="mt-1 text-sm text-blue-600 font-mono">{g.example}</p>
                <p className="mt-1 text-xs text-slate-400">{g.zh}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { mistake: "描述每个数据点（按年份逐一描述）", fix: "选择关键特征：起点、终点、峰值、低谷、转折点、交叉点" },
            { mistake: "没有概述段", fix: "必须在开头或正文第一段用 1-2 句话概括主要趋势" },
            { mistake: "仅使用 increase/decrease", fix: "丰富词汇：rose, grew, climbed, soared / fell, declined, plunged" },
            { mistake: "时态错误（对未来预测使用过去时）", fix: "'is predicted to' / 'is projected to' 用于未来数据" },
            { mistake: "逐条描述每条线", fix: "将相似趋势的线分组，不同趋势的线对比" },
            { mistake: "使用非正式表达 'went up/down'", fix: "使用学术替代词：increased, rose, decreased, declined" },
          ].map((m, i) => (
            <Card key={i} padding="md" className="border-l-4 border-l-red-300">
              <div className="flex gap-2">
                <WarningCircle size={16} weight="fill" className="text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-red-700">{m.mistake}</p>
                  <p className="mt-1 text-xs text-slate-500 text-chinese"><strong>改正：</strong>{m.fix}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Key Lessons */}
      <div className="mt-12 rounded-2xl border border-blue-200 bg-blue-50/50 p-6">
        <div className="flex gap-3">
          <Lightbulb size={22} weight="duotone" className="text-blue-500 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-semibold text-slate-900">核心要点</h3>
            <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-600 text-chinese">
              <li>1. 概述必须具体——提到实际趋势和对比，不说'有很多变化'</li>
              <li>2. 不要描述每年——选择起点、终点、峰值、低谷、转折点和交叉点</li>
              <li>3. 按趋势模式分组，不按单独的线条描述</li>
              <li>4. 使用正确的时态——过去的用一般过去时，未来的用预测形式</li>
              <li>5. 变化趋势语言要多样——避免重复 increase/decrease</li>
              <li>6. 包含数据——每个关键点都要有具体数值支持（约 4-8 个数据点）</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
