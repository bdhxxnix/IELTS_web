import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/shared/Card";
import { SampleCard } from "@/components/writing/SampleCard";
import { CaretLeft, Lightbulb, WarningCircle, ChartPie } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "饼图 Pie Chart — Task 1",
  description: "IELTS Task 1 饼图完整指南 — IDP Band 9 官方范文、比例表达、分数使用、常见错误。",
};

export default function PieChartPage() {
  return (
    <div>
      <Link href="/writing/task1" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回 Task 1 概览
      </Link>

      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600"><ChartPie size={22} weight="duotone" /></div>
        <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">饼图 Pie Chart</h1>
      </div>
      <p className="text-sm text-slate-500 text-chinese">核心能力：描述比例和分布、识别最大/最小份额、比较多张饼图的变化。</p>

      {/* ===== IDP Band 9 SAMPLE ===== */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">官方范文 — 书店各类图书销售占比 (IDP Band 9)</h2>
        <SampleCard
          band="Band 9"
          bandLevel={9}
          source="IDP IELTS Nepal"
          sourceUrl="https://ielts.idp.com/nepal/about/news-and-articles/article-ielts-model-pie-chart-band-score-9"
          prompt="The pie chart below shows the percentage distribution of different types of books sold in a bookstore in a given year.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant.

图表数据：Fiction（小说）35% · Non-Fiction（非虚构）25% · Children&apos;s Books（童书）20% · Science &amp; Technology（科技）15% · Other（其他）5%"
          imageUrl="/images/writing/task1/pie-chart-books.png"
          imageAlt="Pie chart: book sales by category - Fiction 35%, Non-Fiction 25%, Children's 20%, Science 15%, Other 5%"
          examinerNote="IDP 官方 Band 9 范文。单张饼图的标准结构：引言转述 → 按份额从大到小描述 → 概述总结分布模式。关键技巧：用 'made up the largest segment' 而非简单说 'was the largest'；用 'accounting for' 精确表达占比；将相关联的类别合并总结（Fiction + Non-Fiction = 60% 主导市场）。"
        >
          <p><strong>引言：</strong>The pie chart illustrates the percentage of different types of books sold in a particular bookstore during a given year.</p>
          <p><strong>正文 — 按份额从大到小：</strong>Fiction books made up the largest segment, accounting for 35% of total sales. Non-Fiction followed as the second most popular category, representing a quarter of all books sold. Children&apos;s Books accounted for one-fifth of the total, at 20%. Science and Technology titles contributed 15% of overall sales, while the remaining 5% fell into the Other category, covering miscellaneous genres not classified elsewhere.</p>
          <p><strong>概述（Overview）：</strong>Overall, Fiction and Non-Fiction books dominate the bookstore&apos;s sales, together making up 60% of the total. The remaining 40% is distributed across Children&apos;s Books, Science &amp; Technology, and Other categories, with the latter two representing more niche interests among the store&apos;s customers.</p>
        </SampleCard>
      </section>

      {/* Key distinction */}
      <section className="mt-12">
        <Card padding="lg" className="border-l-4 border-l-amber-400 bg-amber-50/50">
          <div className="flex gap-2">
            <WarningCircle size={18} weight="fill" className="text-amber-500 flex-shrink-0" />
            <div>
              <h3 className="text-sm font-semibold text-slate-900">关键区分：百分点 vs 百分比</h3>
              <div className="mt-2 grid gap-2 sm:grid-cols-2 text-sm">
                <div>
                  <p className="text-red-600 font-medium">错误</p>
                  <p className="text-slate-600">&quot;Coal fell by 15 percent&quot;（45%→30% 不是降了 15%，而是降了 33%）</p>
                </div>
                <div>
                  <p className="text-green-600 font-medium">正确</p>
                  <p className="text-slate-600">&quot;Coal&apos;s share fell by 15 <strong>percentage points</strong>, from 45% to 30%&quot;</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Proportion Vocabulary */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">比例表达词汇（来自 Band 9 范文）</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">核心比例动词/短语</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><strong>made up the largest segment</strong> — 构成最大份额</li>
              <li><strong>accounting for X%</strong> — 占 X%</li>
              <li><strong>representing a quarter of</strong> — 占四分之一</li>
              <li><strong>accounted for one-fifth</strong> — 占五分之一</li>
              <li><strong>contributed X% of</strong> — 贡献了 X%</li>
              <li><strong>the remaining X% fell into</strong> — 剩余 X% 归入</li>
            </ul>
          </Card>
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">分布模式描述</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><strong>dominate the sales</strong> — 主导销售</li>
              <li><strong>together making up X%</strong> — 合计占 X%</li>
              <li><strong>is distributed across</strong> — 分布在…之间</li>
              <li><strong>representing more niche interests</strong> — 代表更小众的兴趣</li>
              <li><strong>the second most popular category</strong> — 第二受欢迎的类别</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* Structure */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">饼图范文结构分析</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            { title: "引言", content: "转述题目 → 'The pie chart illustrates the percentage of different types of books sold...'" },
            { title: "正文（按大小排序）", content: "从大到小逐一描述每个扇区，用比例表达 + 具体数字。合并不重要的类别（如 Other 一笔带过）。" },
            { title: "概述（Overview）", content: "总结分布模式 → Fiction + Non-Fiction 占 60%，其余 40% 分散在小众类别。将相关类别合并分析。" },
          ].map((s) => (
            <Card key={s.title} padding="md">
              <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">{s.title}</p>
              <p className="text-sm leading-relaxed text-slate-600 text-chinese">{s.content}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { mistake: "逐块罗列百分比", fix: "从大到小排列，将小份额合并或简化" },
            { mistake: "混淆百分点和百分比", fix: "份额从 45%→30% = 'fell by 15 percentage points'（不是 15%）" },
            { mistake: "没有分布模式概述", fix: "指出分布是集中的还是分散的" },
            { mistake: "忘记使用分数表达", fix: "'a quarter' (25%), 'one-fifth' (20%), 'a third' (~33%) 比数字更自然" },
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
              <li>1. <strong>从大到小</strong>描述扇区——先写最大的，再写最小的</li>
              <li>2. 用<strong>分数</strong>（a quarter, one-fifth）替换部分数字，语言更自然</li>
              <li>3. <strong>合并相关类别</strong>——'Fiction and Non-Fiction together made up 60%'</li>
              <li>4. 概述要<strong>总结分布模式</strong>——是集中还是分散？主导类别是什么？</li>
              <li>5. 区分 <strong>percentage points</strong> 和 <strong>percent</strong>（尤其多饼图）</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
