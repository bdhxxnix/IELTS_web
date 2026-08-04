import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { SampleCard } from "@/components/writing/SampleCard";
import { CaretLeft, Lightbulb, WarningCircle, ChartBar } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "柱状图 Bar Chart — Task 1",
  description: "IELTS Task 1 柱状图完整指南 — IDP Band 9 官方范文、比较语言、语法模式、常见错误。",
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
      <p className="text-sm text-slate-500 text-chinese">静态柱状图重在比较大小和排名，动态柱状图需结合趋势语言。核心：比较极值、分组描述。</p>

      {/* ===== IDP Band 9 SAMPLE ===== */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">官方范文 — 三大汽车品牌全球销量 (IDP Band 9)</h2>
        <SampleCard
          band="Band 9"
          bandLevel={9}
          source="IDP IELTS India"
          sourceUrl="https://ieltsidpindia.com/blog/ielts-model-bar-chart-band-score-9"
          prompt="The bar chart below shows the number of cars sold by three manufacturers (Toyota, Ford, and Honda) in four regions (North America, Europe, Asia, and South America) in 2023.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant."
          imageUrl="/images/writing/task1/bar-chart-band9.png"
          imageAlt="Bar chart: car sales by Toyota, Ford, Honda across four regions, 2023"
          examinerNote="IDP 官方 Band 9 范文。体现了柱状图的所有高分特征：清晰概述（Toyota领先、北美最大市场、南美最小）、按地区分组（而非按品牌逐个描述）、精确的比较语言（consistently led, followed by, slightly lagging）、具体数据支撑、以及总结段回应概述。"
        >
          <p><strong>引言：</strong>The bar chart illustrates the sales figures for Toyota, Ford, and Honda in 2023 across four regions: North America, Europe, Asia, and South America.</p>
          <p><strong>概述：</strong>Overall, Toyota emerged as the leading manufacturer in terms of sales, followed by Ford and then Honda. The most notable trend is that all three manufacturers had their highest sales in North America, while South America saw the lowest sales figures for all three brands.</p>
          <p><strong>正文 1 — 北美与欧洲：</strong>In North America, Toyota sold the most cars, with approximately 500,000 units. Ford followed with around 400,000 units, and Honda trailed behind with just over 300,000 units. Europe showed a different trend, with Toyota maintaining its lead at roughly 300,000 units. Ford and Honda had closer sales figures in this region, with Ford slightly ahead, selling around 250,000 units compared to Honda&apos;s 200,000.</p>
          <p><strong>正文 2 — 亚洲与南美：</strong>Asia had a significant shift in the ranking. Here, Toyota&apos;s sales reached about 400,000 units, Ford sold around 300,000 units, and Honda saw a slight increase compared to its European figures, with sales close to 250,000 units. In South America, all manufacturers had the lowest sales figures. Toyota sold approximately 150,000 units, while Ford and Honda both sold around 100,000 units, with Honda slightly lagging.</p>
          <p><strong>总结：</strong>In summary, Toyota consistently led the sales in all regions, with Ford and Honda following. North America was the most lucrative market for all three manufacturers, while South America had the least sales, indicating a regional preference for these car brands.</p>
        </SampleCard>
      </section>

      {/* Static vs Dynamic */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">静态 vs 动态柱状图</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Card padding="lg" className="border-l-4 border-l-blue-400">
            <h3 className="text-sm font-semibold text-slate-900">静态柱状图</h3>
            <p className="mt-1 text-sm text-slate-500 text-chinese">一个时间点的数据（如上述范文）。策略：按大小分组，聚焦极值和排名。</p>
          </Card>
          <Card padding="lg" className="border-l-4 border-l-orange-400">
            <h3 className="text-sm font-semibold text-slate-900">动态柱状图</h3>
            <p className="mt-1 text-sm text-slate-500 text-chinese">含时间维度（两个或多个年份）。策略：结合比较语言 + 趋势语言，描述变化幅度。</p>
          </Card>
        </div>
      </section>

      {/* Comparison Language — from the sample */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">比较语言库（来自 Band 9 范文）</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">排名/领先</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><strong>emerged as the leading</strong> — 成为领先者</li>
              <li><strong>followed by</strong> — 紧随其后</li>
              <li><strong>trailed behind</strong> — 落后</li>
              <li><strong>maintaining its lead</strong> — 保持领先</li>
              <li><strong>slightly lagging</strong> — 略微落后</li>
            </ul>
          </Card>
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">差异大小</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><strong>considerably lower</strong> — 明显更低</li>
              <li><strong>closer sales figures</strong> — 差距较小</li>
              <li><strong>with X slightly ahead</strong> — X略微领先</li>
              <li><strong>a significant shift in the ranking</strong> — 排名显著变化</li>
              <li><strong>the most lucrative market</strong> — 最大市场</li>
            </ul>
          </Card>
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">极值表达</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><strong>the most notable trend is that...</strong></li>
              <li><strong>had their highest sales in...</strong></li>
              <li><strong>saw the lowest sales figures</strong></li>
              <li><strong>consistently led</strong> — 一贯领先</li>
              <li><strong>all manufacturers had...</strong> — 概括总体</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* Grammar */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">核心语法模式</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { pattern: "最高级", example: "Toyota emerged as the leading manufacturer. North America was the most lucrative market." },
            { pattern: "with + 名词 + 分词", example: "Toyota maintaining its lead at roughly 300,000 units. Honda slightly lagging." },
            { pattern: "while 连接对比", example: "Ford sold around 400,000 units, while Honda trailed behind with just over 300,000." },
            { pattern: "compared to", example: "Ford sold around 250,000 units compared to Honda's 200,000." },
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
            { mistake: "逐条描述每根柱子", fix: "按地区或按大小分组，聚焦极值和显著对比" },
            { mistake: "没有排名意识", fix: "明确指出谁第一、谁最后、谁居中" },
            { mistake: "使用 'the highest number'", fix: "柱状图用 value / figure / 具体单位（如 units）" },
            { mistake: "忽略总结", fix: "可用一句总结回扣概述，如 Band 9 范文的最后一句话" },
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

      <div className="mt-12 rounded-2xl border border-blue-200 bg-blue-50/50 p-6">
        <div className="flex gap-3">
          <Lightbulb size={22} weight="duotone" className="text-blue-500 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-semibold text-slate-900">核心要点</h3>
            <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-600 text-chinese">
              <li>1. <strong>概述明确排名</strong> — 谁第一、谁最后、总体模式是什么</li>
              <li>2. <strong>按类别/地区分组</strong>，不按品牌或柱子逐个描述</li>
              <li>3. 用 <strong>with + 分词</strong> 压缩信息：&quot;with Toyota maintaining its lead&quot;</li>
              <li>4. 每个数据都要有<strong>比较对象</strong>：&quot;compared to Honda&apos;s 200,000&quot;</li>
              <li>5. 结尾<strong>总结句回扣概述</strong>：&quot;indicating a regional preference...&quot;</li>
              <li>6. 动态柱状图必须同时使用<strong>比较语言和变化语言</strong></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
