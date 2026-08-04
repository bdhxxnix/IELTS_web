import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { SampleCard } from "@/components/writing/SampleCard";
import { CaretLeft, Lightbulb, WarningCircle, ChartBar, ArrowsLeftRight } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "柱状图 Bar Chart — Task 1",
  description: "IELTS Task 1 柱状图完整指南 — 静态与动态双范文，含比较策略、语法模式、常见错误。",
};

export default function BarChartPage() {
  return (
    <div>
      <Link href="/writing/task1" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回 Task 1 概览
      </Link>
      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600"><ChartBar size={22} weight="duotone" /></div>
        <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">柱状图 Bar Chart</h1>
      </div>

      {/* ===== STATIC vs DYNAMIC STRATEGY ===== */}
      <section className="mt-6">
        <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-6">
          <div className="flex gap-3 mb-4">
            <ArrowsLeftRight size={24} weight="duotone" className="text-blue-500 flex-shrink-0" />
            <div>
              <h2 className="text-lg font-semibold text-slate-900">静态 vs 动态柱状图 — 两种策略</h2>
              <p className="mt-1 text-sm text-slate-500 text-chinese">柱状图分为两种类型，写作策略完全不同。</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card padding="md" className="border-l-4 border-l-blue-400">
              <h3 className="text-sm font-semibold text-blue-700">静态柱状图 (Static)</h3>
              <p className="mt-1 text-xs text-slate-500 text-chinese"><strong>识别：</strong>仅有<strong>一个时间点</strong>，比较不同类别的数值大小</p>
              <p className="mt-1 text-xs text-slate-500 text-chinese"><strong>策略：</strong>按大小分组（高/中/低），聚焦极值和排名。用比较语言（higher than, the largest, by a wide margin）。<strong>不用趋势语言</strong>（没有'上升''下降'）。</p>
              <p className="mt-2 text-xs text-slate-400">示例：2023年三大汽车品牌在四个地区的销量</p>
            </Card>
            <Card padding="md" className="border-l-4 border-l-orange-400">
              <h3 className="text-sm font-semibold text-orange-700">动态柱状图 (Dynamic)</h3>
              <p className="mt-1 text-xs text-slate-500 text-chinese"><strong>识别：</strong>包含<strong>多个时间点</strong>（如 1985/1990/1995/2000），展示变化趋势</p>
              <p className="mt-1 text-xs text-slate-500 text-chinese"><strong>策略：</strong>按趋势模式分组（持续上升的 vs 先升后降的 vs 增长缓慢的）。同时使用<strong>趋势语言 + 比较语言</strong>。找准峰值、交叉点和整体增长倍数。</p>
              <p className="mt-2 text-xs text-slate-400">示例：1985-2000年四国风能发电量变化</p>
            </Card>
          </div>
        </div>
      </section>

      {/* ===== SAMPLE 1: STATIC — IDP Band 9 ===== */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">静态柱状图范例 — 三大汽车品牌全球销量 (IDP Band 9)</h2>
        <SampleCard
          band="Band 9 · 静态"
          bandLevel={9}
          source="IDP IELTS India"
          sourceUrl="https://ieltsidpindia.com/blog/ielts-model-bar-chart-band-score-9"
          prompt="The bar chart below shows the number of cars sold by three manufacturers (Toyota, Ford, and Honda) in four regions (North America, Europe, Asia, and South America) in 2023.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant."
          imageUrl="/images/writing/task1/bar-chart-band9.png"
          imageAlt="Bar chart: car sales by Toyota, Ford, Honda across four regions, 2023"
          examinerNote="静态柱状图核心技巧：概述明确排名（Toyota 领先、北美最大市场）→ 按地区分组（非按品牌）→ 纯比较语言（consistently led, trailed behind, the most lucrative market）→ 无需趋势词汇（没有'上升''下降'，因为只有一个时间点）。"
        >
          <p><strong>引言：</strong>The bar chart illustrates the sales figures for Toyota, Ford, and Honda in 2023 across four regions: North America, Europe, Asia, and South America.</p>
          <p><strong>概述：</strong>Overall, Toyota emerged as the leading manufacturer in terms of sales, followed by Ford and then Honda. The most notable trend is that all three manufacturers had their highest sales in North America, while South America saw the lowest sales figures for all three brands.</p>
          <p><strong>正文 — 按地区分组：</strong>In North America, Toyota sold the most at ~500,000 units. Ford followed with ~400,000, and Honda trailed with just over 300,000. Europe showed Toyota maintaining its lead at ~300,000, with Ford (~250,000) slightly ahead of Honda (~200,000). In Asia, Toyota reached ~400,000, Ford ~300,000, and Honda ~250,000. South America had the lowest figures — Toyota ~150,000, Ford and Honda both ~100,000, with Honda slightly lagging.</p>
        </SampleCard>
      </section>

      {/* ===== SAMPLE 2: DYNAMIC — IELTS Liz Model ===== */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">动态柱状图范例 — 四国风能发电量变化 1985-2000 (IELTS Liz)</h2>
        <SampleCard
          band="Band 9 · 动态"
          bandLevel={9}
          source="IELTS Liz (ieltsliz.com)"
          sourceUrl="https://ieltsliz.com/ielts-bar-chart-model-answer-2023/"
          prompt="The bar chart below shows the amount of energy generated by wind in four countries (India, Denmark, Germany, and the United States) in four years: 1985, 1990, 1995, and 2000. Units are measured in megawatts.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant."
          examinerNote="动态柱状图（Bar Chart of Change Over Time）——IELTS Liz 指出这类图'更像折线图而非普通柱状图'。核心策略：概述指出总体趋势（四国各有增长但模式不同）→ 按趋势模式分组（持续增长的 vs 先升后降的）→ 趋势语言 + 比较语言并用 → 找准峰值和交叉点（Denmark 在 2000 年超越 US）。"
        >
          <div className="mb-4 rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">图表数据</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b-2 border-slate-200 text-left"><th className="py-2 pr-4 text-xs font-semibold text-slate-500">国家</th><th className="py-2 pr-4 text-xs font-semibold text-slate-500 text-right">1985</th><th className="py-2 pr-4 text-xs font-semibold text-slate-500 text-right">1990</th><th className="py-2 pr-4 text-xs font-semibold text-slate-500 text-right">1995</th><th className="py-2 text-xs font-semibold text-slate-500 text-right">2000</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  <tr><td className="py-2 pr-4 font-medium text-slate-700">USA</td><td className="py-2 pr-4 text-right text-slate-600">1,200</td><td className="py-2 pr-4 text-right text-amber-600 font-medium">1,600+</td><td className="py-2 pr-4 text-right text-slate-600">~1,550</td><td className="py-2 text-right text-slate-600">~1,500</td></tr>
                  <tr><td className="py-2 pr-4 font-medium text-slate-700">Denmark</td><td className="py-2 pr-4 text-right text-slate-600">~200</td><td className="py-2 pr-4 text-right text-slate-600">—</td><td className="py-2 pr-4 text-right text-slate-600">—</td><td className="py-2 text-right text-green-600 font-medium">~1,600+</td></tr>
                  <tr><td className="py-2 pr-4 font-medium text-slate-700">India</td><td className="py-2 pr-4 text-right text-slate-600">~200</td><td className="py-2 pr-4 text-right text-slate-600">—</td><td className="py-2 pr-4 text-right text-slate-600">—</td><td className="py-2 text-right text-slate-600">~1,200</td></tr>
                  <tr><td className="py-2 pr-4 font-medium text-slate-700">Germany</td><td className="py-2 pr-4 text-right text-slate-600">~400</td><td className="py-2 pr-4 text-right text-slate-600">—</td><td className="py-2 pr-4 text-right text-slate-600">—</td><td className="py-2 text-right text-slate-600">~800+</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <p><strong>引言：</strong>The bar chart illustrates how much energy was produced by wind in four countries (India, Denmark, Germany and the United States) in four years (1985, 1990, 1995 and 2000). Units are measured in megawatts.</p>
          <p><strong>概述：</strong>Overall, the US produced the most wind energy over the period given except in the final year when Denmark produced the most. India, Denmark and Germany witnessed a steady climb over the years in the amount of energy they generated, whereas the US showed an initial increase followed by a slight decline.</p>
          <p><strong>正文 1 — USA (先升后降)：</strong>In terms of the US, energy production stood at 1,200 megawatts in 1985. It peaked in 1990 at just over 1,600 before falling by around 100 to 1,500 in the final year.</p>
          <p><strong>正文 2 — Denmark, India, Germany (持续上升)：</strong>On the other hand, the energy generated in Denmark was just over 200 megawatts in 1985 and then rose almost eight-fold over the years to peak at just over 1,600 in 2000. India also saw a significant rise in energy generation, starting at 200 and ending at 1,200. Lastly, Germany saw a much lower growth rate, only doubling over the period to reach just over 800.</p>
        </SampleCard>
      </section>

      {/* Static vs Dynamic comparison table */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">静态 vs 动态柱状图 — 策略对比</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-slate-200"><th className="text-left py-2 pr-4 text-xs font-semibold text-slate-500 uppercase">对比维度</th><th className="text-left py-2 px-4 text-xs font-semibold text-blue-600 uppercase">静态柱状图</th><th className="text-left py-2 pl-4 text-xs font-semibold text-orange-600 uppercase">动态柱状图</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr><td className="py-2 pr-4 font-medium">时间</td><td className="py-2 px-4 text-slate-600">单一时间点</td><td className="py-2 pl-4 text-slate-600">多个时间点</td></tr>
              <tr><td className="py-2 pr-4 font-medium">核心语言</td><td className="py-2 px-4 text-slate-600">比较语言：higher than, the largest, by a margin</td><td className="py-2 pl-4 text-slate-600">趋势+比较：rose sharply, peaked at, overtook</td></tr>
              <tr><td className="py-2 pr-4 font-medium">概述重点</td><td className="py-2 px-4 text-slate-600">谁第一、谁最后、分布模式</td><td className="py-2 pl-4 text-slate-600">整体变化方向、增长模式差异</td></tr>
              <tr><td className="py-2 pr-4 font-medium">分组策略</td><td className="py-2 px-4 text-slate-600">按大小分组（高值组 vs 低值组）</td><td className="py-2 pl-4 text-slate-600">按趋势分组（持续升 vs 波动 vs 下降）</td></tr>
              <tr><td className="py-2 pr-4 font-medium">数据选择</td><td className="py-2 px-4 text-slate-600">极值 + 最大差距</td><td className="py-2 pl-4 text-slate-600">起点+终点+峰值+转折点+交叉点</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { mistake: "静态图用了趋势词（'increased from...'）", fix: "只有多个时间点才用趋势词。单时间点只用比较级和最高级" },
            { mistake: "动态图忽略了峰值和交叉点", fix: "像折线图一样对待动态柱状图——peak at, overtake, surpass 这些词要用" },
            { mistake: "静态图逐条描述每根柱子", fix: "按地区或大小分组" },
            { mistake: "动态图按年份依次描述", fix: "按国家/类别的增长模式分组" },
          ].map((m, i) => (
            <Card key={i} padding="md" className="border-l-4 border-l-red-300">
              <div className="flex gap-2"><WarningCircle size={16} weight="fill" className="text-red-400 flex-shrink-0 mt-0.5" /><div><p className="text-sm font-medium text-red-700">{m.mistake}</p><p className="mt-1 text-xs text-slate-500 text-chinese"><strong>改正：</strong>{m.fix}</p></div></div>
            </Card>
          ))}
        </div>
      </section>

      <div className="mt-12 rounded-2xl border border-blue-200 bg-blue-50/50 p-6">
        <div className="flex gap-3"><Lightbulb size={22} weight="duotone" className="text-blue-500 flex-shrink-0 mt-0.5" />
          <div><h3 className="text-base font-semibold text-slate-900">核心要点</h3>
            <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-600 text-chinese">
              <li>1. <strong>先判断静态还是动态</strong>——看 X 轴有没有时间（年份、月份等）</li>
              <li>2. 静态 = 纯比较（谁最大、谁最小、差距多大）</li>
              <li>3. 动态 = 比较 + 趋势（什么在增长、什么在下降、谁超越了谁）</li>
              <li>4. 两种都需要概述——但概述的<strong>重点不同</strong>（见上表）</li>
              <li>5. 用 <strong>with + 分词</strong> 和 <strong>respectively</strong> 压缩信息</li>
            </ul></div></div>
      </div>
    </div>
  );
}
