import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { SampleCard } from "@/components/writing/SampleCard";
import { CaretLeft, Star, Lightbulb, WarningCircle, ChartBar } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "柱状图 Bar Chart — Task 1",
  description: "IELTS Task 1 柱状图完整指南 — 官方范文、比较语言、语法模式。含 IDP 官方范文。",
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
      <p className="text-sm text-slate-500 text-chinese">静态柱状图重在比较，动态柱状图需结合趋势语言。核心能力：比较大小、识别极端值、合理分组。</p>

      {/* ===== IDP SAMPLE ===== */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">官方范文 — IDP Band 7 柱状图</h2>
        <SampleCard
          band="Band 7"
          bandLevel={7}
          source="IDP IELTS India"
          sourceUrl="https://ieltsidpindia.com/prepare/ielts-academic-writing-task-1"
          prompt="The bar chart below shows [data comparing categories across a specific time period].

Summarise the information by selecting and reporting the main features, and make comparisons where relevant."
          imageUrl="https://images.ctfassets.net/unrdeg6se4ke/4xsQ1TIDiYSm1lTb0hnv7f/b6fc88e19bcd7fdbf4e2e750acc83938/9.PNG"
          imageAlt="IDP official bar chart sample question"
          examinerNote="IDP 官方柱状图范文（Band 7 水平）。注意 Band 7 与 Band 9 的差距：Band 7 覆盖了所有主要特征，但比较可能不够深入，词汇变化可能不够充分。可以此范文为参照，对照 Band 9 折线图范文中的语言复杂度来提升。"
        >
          <p>
            <strong>范文要点（IDP 官方评注）：</strong>这篇 Band 7 范文完成了以下关键任务：
          </p>
          <ul className="list-disc pl-4 space-y-1">
            <li>引言转述了题目，没有照抄</li>
            <li>概述清晰指出了最高和最低类别</li>
            <li>正文按类别分组，而非逐一罗列</li>
            <li>使用了比较语言（higher than, the lowest, in contrast）</li>
            <li>包含了具体数据支持</li>
          </ul>
          <p className="mt-3">
            <strong>提升到 Band 8+ 的空间：</strong>使用更精确的比较表达（&quot;roughly double&quot;, &quot;by a wide margin&quot;）、增加副词修饰（&quot;considerably higher&quot;, &quot;marginally lower&quot;）、使用 &quot;respectively&quot; 压缩成对数据、减少重复使用同一个比较结构。
          </p>
        </SampleCard>
      </section>

      {/* Static vs Dynamic */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">静态 vs 动态柱状图</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Card padding="lg" className="border-l-4 border-l-blue-400">
            <h3 className="text-sm font-semibold text-slate-900">静态柱状图</h3>
            <p className="mt-1 text-sm text-slate-500 text-chinese">一个时间点的数据。策略：按大小分组（高/中/低），聚焦极值。</p>
            <p className="mt-2 text-xs text-slate-400">示例：2019年某国家8个类别的每周家庭支出</p>
          </Card>
          <Card padding="lg" className="border-l-4 border-l-orange-400">
            <h3 className="text-sm font-semibold text-slate-900">动态柱状图</h3>
            <p className="mt-1 text-sm text-slate-500 text-chinese">含时间维度的数据。策略：结合比较语言 + 趋势语言。</p>
            <p className="mt-2 text-xs text-slate-400">示例：五个国家 2010年与2018年 出口额对比</p>
          </Card>
        </div>
      </section>

      {/* Comparison Language */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">比较语言库（含范文例句）</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">描述大差异</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>considerably higher than</li>
              <li>substantially more than</li>
              <li>far / by far the largest</li>
              <li>roughly double / triple</li>
              <li>by a wide / significant margin</li>
            </ul>
          </Card>
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">描述小差异</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>marginally higher / lower</li>
              <li>slightly more / less</li>
              <li>roughly / approximately equal</li>
              <li>a negligible difference</li>
              <li>more or less the same</li>
            </ul>
          </Card>
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">排名表达</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>ranked first / top</li>
              <li>in first / second / last place</li>
              <li>followed by</li>
              <li>the second/third highest</li>
              <li>respectively（成对数据）</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* Grammar */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">核心语法模式</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { pattern: "比较级 + than", example: "Exports from China were significantly higher than those from Germany." },
            { pattern: "最高级", example: "Housing was the most expensive category, while education was the least." },
            { pattern: "account for / represent / constitute", example: "Housing and food together accounted for roughly 40% of total weekly spending." },
            { pattern: "respectively（成对数据）", example: "China and the USA stood at $1.5 trillion and $1.3 trillion respectively." },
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
            { mistake: "逐条描述每根柱子", fix: "按大小分组，聚焦极值和显著对比" },
            { mistake: "动态图忽略时间变化", fix: "两个时间点都要描述，并计算变化幅度" },
            { mistake: "使用 'the highest number'", fix: "柱状图不一定表示'数量'——用 value / figure / amount" },
            { mistake: "混淆静态与动态策略", fix: "静态 = 仅比较；动态 = 比较 + 趋势" },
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
              <li>1. 将柱子分组——不要一根一根描述</li>
              <li>2. 使用 &apos;respectively&apos; 高效处理成对数据</li>
              <li>3. 聚焦极值——最高、最低、最大差距、最接近的一对</li>
              <li>4. 如果数值相近，明确指出 &apos;roughly equal&apos;, &apos;comparable figures&apos;</li>
              <li>5. 避免列出每个类别——将低值组合：&apos;其余类别各占不到…&apos;</li>
              <li>6. 动态柱状图需要同时使用比较语言和变化语言</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
