import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/shared/Card";
import { SampleCard } from "@/components/writing/SampleCard";
import { CaretLeft, Lightbulb, ChartDonut } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "混合图 Mixed Charts — Task 1",
  description: "IELTS Task 1 混合图完整指南 — Cambridge 官方 Band 9 范文（折线图+柱状图），含双图整合策略。",
};

export default function MixedChartsPage() {
  return (
    <div>
      <Link href="/writing/task1" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回 Task 1 概览
      </Link>
      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600"><ChartDonut size={22} weight="duotone" /></div>
        <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">混合图 Mixed Charts</h1>
      </div>
      <p className="text-sm text-slate-500 text-chinese">两种不同图表类型、相关数据。核心：为每个图表使用合适的语言、交叉引用、发现关联。</p>

      {/* ===== Cambridge Band 9 SAMPLE ===== */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">
          Cambridge 官方 Band 9 范文 — 英国出入境旅游 (折线图 + 柱状图)
        </h2>
        <SampleCard
          band="Band 9"
          bandLevel={9}
          source="Cambridge IELTS Test Books (via ieltsliz.com)"
          sourceUrl="https://ieltsliz.com/ielts-line-graph-and-bar-chart-model-answer-band-9/"
          prompt="The line graph below shows visits to and from the UK from 1979 to 1999. The bar chart shows the most popular countries visited by UK residents in 1999.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant.

单位：millions of people（百万人）"
          imageUrl="/images/writing/task1/mixed-charts-uk-visits.jpg"
          imageAlt="Line graph: UK visits 1979-1999 + Bar chart: top 5 countries visited by UK residents 1999"
          examinerNote="Cambridge 官方 Band 9 范文。双图整合的标准示范：引言同时覆盖两张图 → 概述提取每张图最重要的发现 → 正文1描述折线图 → 正文2描述柱状图。注意：概述中不包含具体数据（Band 9 特征），每个正文段都有具体数字支撑。"
        >
          <p><strong>引言（双图转述）：</strong>The line graph illustrates the number of UK residents going abroad from the UK and overseas residents visiting the UK between 1979 and 1999. The bar chart gives information about how many UK residents travelled to five of the most popular countries in 1999. Units are measured in millions of people.</p>
          <p><strong>概述（双图总结）：</strong>Overall, there was an increase in the number of visits to and from the UK over the period given. There were more visits abroad by UK residents than visits to the UK by overseas residents. The most popular country to visit by UK residents was France in 1999.</p>
          <p><strong>正文 1 — 折线图细节：</strong>In 1979, the number of visits abroad by UK residents was just under 15 million. This figure rose significantly to reach over 50 million in 1999. Visits to the UK by overseas residents started at around 10 million in 1979, climbing steadily to just under 30 million by the final year.</p>
          <p><strong>正文 2 — 柱状图细节：</strong>In 1999, France was visited by over 10 million UK residents, followed by Spain at approximately 9 million. The USA and Greece had about 4 million and 3 million visitors respectively. The least popular country visited was Turkey, which had only about 2 million UK residents going there.</p>
        </SampleCard>
      </section>

      {/* Two strategies */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">两种整合策略</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Card padding="lg" className="border-l-4 border-l-blue-400">
            <h3 className="text-sm font-semibold text-slate-900">策略 A：一图一段（如上范文）</h3>
            <p className="mt-1 text-sm text-slate-500 text-chinese">当两张图展示同一主题的不同方面且直接重叠少时使用。引言双图转述 → 概述跨图总结 → 正文1=图A → 正文2=图B。</p>
          </Card>
          <Card padding="lg" className="border-l-4 border-l-orange-400">
            <h3 className="text-sm font-semibold text-slate-900">策略 B：主题跨图分组</h3>
            <p className="mt-1 text-sm text-slate-500 text-chinese">当两张图共享类别且可以追踪关系时使用。按主题分组，每段含双图数据。如：正文1=高增长国家（双图数据）→ 正文2=低增长国家。</p>
          </Card>
        </div>
      </section>

      {/* Cross referencing */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">双图整合关键语言</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { fn: "引言：同时覆盖双图", ex: "The line graph illustrates... The bar chart gives information about... Units are measured in..." },
            { fn: "概述：跨图关联", ex: "Overall, there was an increase in both... There were more X than Y... The most popular... was..." },
            { fn: "切换图表时", ex: "Turning to the bar chart... / In terms of the second chart... / As for..." },
            { fn: "发现关联时", ex: "This pattern is consistent with... / This may explain why... as shown in..." },
          ].map((c) => (
            <Card key={c.fn} padding="md">
              <p className="text-xs font-semibold text-blue-600 uppercase mb-2">{c.fn}</p>
              <p className="text-sm text-slate-600 font-mono leading-relaxed">{c.ex}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Key lessons */}
      <div className="mt-12 rounded-2xl border border-blue-200 bg-blue-50/50 p-6">
        <div className="flex gap-3">
          <Lightbulb size={22} weight="duotone" className="text-blue-500 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-semibold text-slate-900">核心要点</h3>
            <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-600 text-chinese">
              <li>1. <strong>引言必须覆盖两张图</strong>——分别转述，通常两句话</li>
              <li>2. <strong>概述跨图总结</strong>——从每张图中提取最重要的 1-2 个发现</li>
              <li>3. <strong>为每张图使用正确的语言类型</strong>——折线图用趋势语言，柱状图用比较语言</li>
              <li>4. <strong>两张图大致均等对待</strong>——不要让一张图只有两句话</li>
              <li>5. 如果两张图之间的<strong>关联不明显，不要强行关联</strong>——像范文一样分别描述即可</li>
              <li>6. <strong>控制字数</strong>——仍只有 ~180 词。选择关键特征，不是每条数据都写</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
