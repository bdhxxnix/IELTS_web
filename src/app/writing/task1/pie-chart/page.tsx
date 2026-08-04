import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/shared/Card";
import { SampleCard } from "@/components/writing/SampleCard";
import { CaretLeft, Lightbulb, WarningCircle, ChartPie, ArrowsLeftRight } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "饼图 Pie Chart — Task 1",
  description: "IELTS Task 1 饼图完整指南 — 静态与动态双范文，含比例表达、多饼图比较策略。",
};

export default function PieChartPage() {
  return (
    <div>
      <Link href="/writing/task1" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6"><CaretLeft size={16} /> 返回 Task 1 概览</Link>
      <div className="flex items-center gap-3 mb-2"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600"><ChartPie size={22} weight="duotone" /></div><h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">饼图 Pie Chart</h1></div>

      {/* STATIC vs DYNAMIC */}
      <section className="mt-6">
        <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-6">
          <div className="flex gap-3 mb-4"><ArrowsLeftRight size={24} weight="duotone" className="text-blue-500 flex-shrink-0" /><div><h2 className="text-lg font-semibold text-slate-900">静态 vs 动态饼图 — 两种策略</h2><p className="mt-1 text-sm text-slate-500 text-chinese">饼图可能是单张（静态）或多张（动态，比较不同时间点的份额变化）。</p></div></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card padding="md" className="border-l-4 border-l-blue-400"><h3 className="text-sm font-semibold text-blue-700">静态饼图 (Single Pie)</h3><p className="mt-1 text-xs text-slate-500 text-chinese"><strong>识别：</strong>只有<strong>一张饼图</strong>，展示一个时间点的组成分布</p><p className="mt-1 text-xs text-slate-500 text-chinese"><strong>策略：</strong>从大到小按顺序描述各扇区。合并小份额。概述总结分布模式（集中的还是分散的，什么占主导）。<strong>只用比例语言</strong>，无需趋势词汇。</p></Card>
            <Card padding="md" className="border-l-4 border-l-orange-400"><h3 className="text-sm font-semibold text-orange-700">动态饼图 (Multiple Pies)</h3><p className="mt-1 text-xs text-slate-500 text-chinese"><strong>识别：</strong>有<strong>两张或更多饼图</strong>，比较不同时间点的份额变化</p><p className="mt-1 text-xs text-slate-500 text-chinese"><strong>策略：</strong>概述指出最大的份额转移（什么增了什么减了）。正文描述每张饼图的分布，同时交叉对比变化。需要<strong>比例语言 + 变化语言</strong>（surged, declined, fell sharply）。注意百分点 vs 百分比。</p></Card>
          </div>
        </div>
      </section>

      {/* SAMPLE 1: STATIC */}
      <section className="mt-12"><h2 className="text-xl font-semibold text-slate-900 mb-4">静态饼图范例 — 书店图书销售占比 (IDP Band 9)</h2>
        <SampleCard band="Band 9 · 静态" bandLevel={9} source="IDP IELTS Nepal" sourceUrl="https://ielts.idp.com/nepal/about/news-and-articles/article-ielts-model-pie-chart-band-score-9" prompt="The pie chart below shows the percentage distribution of different types of books sold in a bookstore in a given year.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant." imageUrl="/images/writing/task1/pie-chart-books.png" imageAlt="Pie chart: book sales — Fiction 35%, Non-Fiction 25%, Children's 20%, Science 15%, Other 5%" examinerNote="静态单张饼图示范：从大到小排列（Fiction 35% → Non-Fiction 25% → ... → Other 5%）→ 合并相关类别做概述（Fiction + Non-Fiction = 60% 主导市场）→ 用 proportion 语言（made up the largest segment, accounting for, representing a quarter of）。不用任何趋势词汇。">
          <p><strong>引言：</strong>The pie chart illustrates the percentage of different types of books sold in a particular bookstore during a given year.</p>
          <p><strong>正文 — 从大到小：</strong>Fiction books made up the largest segment, accounting for 35% of total sales. Non-Fiction followed as the second most popular category, representing a quarter of all books sold. Children&apos;s Books accounted for one-fifth of the total, at 20%. Science and Technology titles contributed 15% of overall sales, while the remaining 5% fell into the Other category.</p>
          <p><strong>概述：</strong>Overall, Fiction and Non-Fiction books dominate the bookstore&apos;s sales, together making up 60% of the total. The remaining 40% is distributed across Children&apos;s Books, Science &amp; Technology, and Other categories, with the latter two representing more niche interests.</p>
        </SampleCard>
      </section>

      {/* SAMPLE 2: DYNAMIC */}
      <section className="mt-12"><h2 className="text-xl font-semibold text-slate-900 mb-4">动态饼图范例 — 英国家庭能源消费变化 2005 vs 2022 (Band 9)</h2>
        <SampleCard band="Band 9 · 动态" bandLevel={9} source="IELTS Training Camp" sourceUrl="https://www.ieltstrainingcamp.com/es/guides/ielts-writing-task-1-pie-chart-band-9-sample" prompt="The two pie charts below show the distribution of household energy consumption by source in the United Kingdom in 2005 and 2022.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant." examinerNote="动态双饼图示范——这是最具挑战性的题型之一。核心策略：概述指出最大的份额转移（Gas 保持主导但下降、Coal 暴跌、Renewables 飙升成为第二大来源）→ 正文1描述 2005 的分布 → 正文2描述 2022 的变化并嵌入与 2005 的对比。关键技巧：在正文2中同时使用比例语言和变化语言（surged, fell sharply, remained unchanged, increased marginally）。注意：这是 178 词的紧凑范文，考官四项全部给 9 分。">
          <div className="mb-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">2005 年能源分布</p>
              <table className="w-full text-sm"><tbody className="divide-y divide-slate-100">
                <tr><td className="py-1.5 text-slate-700">Gas</td><td className="py-1.5 text-right font-medium text-slate-900">35%</td></tr>
                <tr><td className="py-1.5 text-slate-700">Electricity (coal)</td><td className="py-1.5 text-right font-medium text-slate-900">28%</td></tr>
                <tr><td className="py-1.5 text-slate-700">Oil</td><td className="py-1.5 text-right font-medium text-slate-900">18%</td></tr>
                <tr><td className="py-1.5 text-slate-700">Electricity (nuclear)</td><td className="py-1.5 text-right font-medium text-slate-900">12%</td></tr>
                <tr><td className="py-1.5 text-slate-700">Renewables</td><td className="py-1.5 text-right font-medium text-slate-900">7%</td></tr>
              </tbody></table>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">2022 年能源分布</p>
              <table className="w-full text-sm"><tbody className="divide-y divide-slate-100">
                <tr><td className="py-1.5 text-slate-700">Gas</td><td className="py-1.5 text-right font-medium text-slate-900">32%</td><td className="text-right text-xs text-red-500">▼ -3pp</td></tr>
                <tr><td className="py-1.5 text-slate-700">Electricity (renewables)</td><td className="py-1.5 text-right font-medium text-green-600">26%</td><td className="text-right text-xs text-green-600">▲ +19pp</td></tr>
                <tr><td className="py-1.5 text-slate-700">Oil</td><td className="py-1.5 text-right font-medium text-slate-900">18%</td><td className="text-right text-xs text-slate-400">— 0</td></tr>
                <tr><td className="py-1.5 text-slate-700">Electricity (nuclear)</td><td className="py-1.5 text-right font-medium text-slate-900">14%</td><td className="text-right text-xs text-green-600">▲ +2pp</td></tr>
                <tr><td className="py-1.5 text-slate-700">Electricity (coal)</td><td className="py-1.5 text-right font-medium text-slate-900">10%</td><td className="text-right text-xs text-red-500">▼ -18pp</td></tr>
              </tbody></table>
            </div>
          </div>
          <p><strong>引言：</strong>The two pie charts compare the breakdown of household energy use by source in the UK for the years 2005 and 2022.</p>
          <p><strong>概述（关键！不包含数字，只提趋势）：</strong>Overall, gas remained the dominant source in both years, accounting for roughly a third of household energy consumption across the period. The most significant change was the steep decline in coal-generated electricity and a corresponding rise in renewable energy, which grew from a minor share to become the second-largest source by 2022.</p>
          <p><strong>正文 1 — 2005 分布：</strong>In 2005, gas represented 35% of household energy, followed by coal-generated electricity at 28% and oil at 18%. Nuclear electricity accounted for 12%, while renewables contributed a modest 7%.</p>
          <p><strong>正文 2 — 2022 变化 + 对比：</strong>By 2022, gas had declined slightly to 32%, retaining its position as the leading source. Renewable electricity, however, surged to 26%, making it the second most significant contributor. Coal, by contrast, fell sharply to just 10%, less than half its 2005 figure. Oil remained unchanged at 18%, while nuclear energy&apos;s share increased marginally to 14%.</p>
        </SampleCard>
      </section>

      {/* Strategy comparison */}
      <section className="mt-12"><h2 className="text-xl font-semibold text-slate-900">静态 vs 动态饼图 — 策略对比</h2>
        <div className="mt-4 overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b-2 border-slate-200"><th className="text-left py-2 pr-4 text-xs font-semibold text-slate-500 uppercase">对比维度</th><th className="text-left py-2 px-4 text-xs font-semibold text-blue-600 uppercase">静态（单张饼图）</th><th className="text-left py-2 pl-4 text-xs font-semibold text-orange-600 uppercase">动态（多张饼图）</th></tr></thead><tbody className="divide-y divide-slate-100">
          <tr><td className="py-2 pr-4 font-medium">核心语言</td><td className="py-2 px-4 text-slate-600">比例语言：accounted for, represented, made up</td><td className="py-2 pl-4 text-slate-600">比例 + 变化：surged (7%→26%), fell sharply (28%→10%), remained unchanged</td></tr>
          <tr><td className="py-2 pr-4 font-medium">概述重点</td><td className="py-2 px-4 text-slate-600">分布模式：什么占主导、是否集中</td><td className="py-2 pl-4 text-slate-600">份额转移：什么增了、什么减了、谁变成第二</td></tr>
          <tr><td className="py-2 pr-4 font-medium">正文组织</td><td className="py-2 px-4 text-slate-600">从大到小一一段描述</td><td className="py-2 pl-4 text-slate-600">正文1=年份1分布，正文2=年份2分布+与年份1对比</td></tr>
          <tr><td className="py-2 pr-4 font-medium">关键词</td><td className="py-2 px-4 text-slate-600">a quarter, one-fifth, the largest share</td><td className="py-2 pl-4 text-slate-600">surged, fell sharply, less than half its [year] figure, a corresponding rise</td></tr>
        </tbody></table></div>
      </section>

      {/* Common mistakes */}
      <section className="mt-12"><h2 className="text-xl font-semibold text-slate-900">常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">{[
          { mistake: "多饼图只描述不比较：'2005年Gas占35%，2022年Gas占32%'", fix: "必须比较：'Gas declined slightly from 35% to 32%'。单纯的罗列 = Band 5-6" },
          { mistake: "混淆百分点和百分比", fix: "35%→32% = fell by 3 percentage points（不是 fell by 3 percent）" },
          { mistake: "概述中包含数据", fix: "动态饼图的概述只提趋势方向和模式，不写具体数字（Band 9 特征）" },
          { mistake: "忘记合并小份额", fix: "几个 &lt;5% 的类别合起来一笔带过，不要逐个列" },
        ].map((m, i) => (<Card key={i} padding="md" className="border-l-4 border-l-red-300"><div className="flex gap-2"><WarningCircle size={16} weight="fill" className="text-red-400 flex-shrink-0 mt-0.5" /><div><p className="text-sm font-medium text-red-700">{m.mistake}</p><p className="mt-1 text-xs text-slate-500 text-chinese"><strong>改正：</strong>{m.fix}</p></div></div></Card>))}</div>
      </section>

      <div className="mt-12 rounded-2xl border border-blue-200 bg-blue-50/50 p-6"><div className="flex gap-3"><Lightbulb size={22} weight="duotone" className="text-blue-500 flex-shrink-0 mt-0.5" /><div><h3 className="text-base font-semibold text-slate-900">核心要点</h3><ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-600 text-chinese"><li>1. <strong>先数有几张饼图</strong>——一张 = 静态，两张或更多 = 动态</li><li>2. 静态从大到小描述，概述强调分布模式</li><li>3. 动态概述强调<strong>份额转移</strong>（最大的变化是什么）</li><li>4. 正文2中<strong>同时嵌入对比</strong>——不要单独描述第二年再回头比较</li><li>5. 区分 <strong>percentage points</strong>（百分点）和 <strong>percent</strong>（百分比）</li></ul></div></div></div>
    </div>
  );
}
