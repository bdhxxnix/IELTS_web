import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, Star, Lightbulb, WarningCircle, ChartPie } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "饼图 Pie Chart — Task 1",
  description: "IELTS Task 1 饼图完整指南 — 比例表达、分数使用、多饼图比较、范文分析。含官方 Band 8.5 范文。",
};

export default function PieChartPage() {
  return (
    <div>
      <Link href="/writing/task1" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回 Task 1 概览
      </Link>

      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
          <ChartPie size={22} weight="duotone" />
        </div>
        <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">饼图 Pie Chart</h1>
      </div>
      <p className="text-sm text-slate-500 text-chinese">核心能力：描述比例和分布、识别最大/最小份额、比较多张饼图的变化。</p>

      {/* Sample */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">官方范文分析 — 能源来源 (1990 vs 2010)</h2>
        <Card padding="lg" className="mt-4">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700 mb-3">
            <Star size={12} weight="fill" /> Band 8.5
          </span>
          <p className="text-sm leading-relaxed text-slate-600 text-chinese">
            两张饼图展示欧洲某国家 1990 年和 2010 年五种能源的发电比例。概述指出能源结构趋向多元化，从煤炭向清洁能源转移。
          </p>
          <div className="mt-4 space-y-3">
            {[
              { part: "正文 1 — 下降的能源", content: "煤炭：45% → 30%（份额跌三分之一但仍是最大来源）；石油：25% → 20%。化石燃料整体从 65% 降至 50%。" },
              { part: "正文 2 — 增长的能源", content: "天然气：15% → 25%（升至第二大来源）；核能：稳定在 ~10%；可再生能源：5% → 15%（翻三倍）。清洁能源合计从 15% 升至 25%。" },
            ].map((s) => (
              <div key={s.part} className="rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{s.part}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 text-chinese">{s.content}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Important: percentage points vs percent */}
      <section className="mt-8">
        <Card padding="lg" className="border-l-4 border-l-amber-400 bg-amber-50/50">
          <div className="flex gap-2">
            <WarningCircle size={18} weight="fill" className="text-amber-500 flex-shrink-0" />
            <div>
              <h3 className="text-sm font-semibold text-slate-900">关键区分：百分点 vs 百分比</h3>
              <div className="mt-2 grid gap-2 sm:grid-cols-2 text-sm">
                <div>
                  <p className="text-red-600 font-medium">❌ 错误</p>
                  <p className="text-slate-600">"Coal fell by 15 percent"（45%→30%不是降了15%，而是降了33%）</p>
                </div>
                <div>
                  <p className="text-green-600 font-medium">✅ 正确</p>
                  <p className="text-slate-600">"Coal's share fell by 15 percentage points, from 45% to 30%"</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Proportion Vocabulary */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">比例表达词汇</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">核心比例动词</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><strong>accounted for</strong> — Housing accounted for 35% of total spending.</li>
              <li><strong>constituted</strong> — Food constituted just over a quarter.</li>
              <li><strong>represented</strong> — Transport represented a relatively small share.</li>
              <li><strong>made up</strong> — Leisure and utilities together made up roughly one-fifth.</li>
              <li><strong>comprised</strong> — The smallest category comprised only 3%.</li>
            </ul>
          </Card>
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">份额大小描述</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><strong>the lion&apos;s share</strong> — 最大份额</li>
              <li><strong>the bulk of</strong> — 大部分</li>
              <li><strong>a tiny / marginal fraction</strong> — 极小份额</li>
              <li><strong>roughly a third / a quarter</strong> — ~33% / ~25%</li>
              <li><strong>just over / just under half</strong> — 略高/低于 50%</li>
              <li><strong>a disproportionate amount</strong> — 不成比例的大份额</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* Grammar */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">核心语法模式</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { pattern: "X accounted for Y% of Z", example: "Housing accounted for 35% of the average monthly budget." },
            { pattern: "A (far) larger proportion of X went to Y", example: "A far larger proportion went to housing than to entertainment." },
            { pattern: "X was the [superlative] category", example: "Housing was the single largest category, accounting for just over a third." },
            { pattern: "Together, X and Y comprised Z%", example: "Together, housing and food constituted approximately 55%." },
          ].map((g, i) => (
            <ScrollReveal key={g.pattern} delay={i * 0.08}>
              <Card padding="md">
                <p className="text-sm font-semibold text-slate-900">{g.pattern}</p>
                <p className="mt-1 text-sm text-blue-600 font-mono">{g.example}</p>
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
            { mistake: "逐一列出每块饼的百分比", fix: "按大小分组，只突出关键份额" },
            { mistake: "混淆百分'点'和百分'比'", fix: "份额从 45%→30% = 降了 15 个百分点（不是 15%）" },
            { mistake: "没有描述分布模式", fix: "概述应说明分布是集中的、均匀的还是偏斜的" },
            { mistake: "忽略多张饼图的时间变化", fix: "必须描述不同时间点之间的份额转移" },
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
    </div>
  );
}
