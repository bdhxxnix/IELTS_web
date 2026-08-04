import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, Star, Lightbulb, WarningCircle, ChartDonut } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "混合图 Mixed Charts — Task 1",
  description: "IELTS Task 1 混合图完整指南 — 双图整合、交叉引用、发现关联。含官方 Band 8.5 范文。",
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
      <p className="text-sm text-slate-500 text-chinese">两种不同图表类型、相关数据。核心能力：为每个图表使用合适的语言类型、交叉引用、发现关联。</p>

      {/* Two strategies */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">两种整合策略</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Card padding="lg" className="border-l-4 border-l-blue-400">
            <h3 className="text-sm font-semibold text-slate-900">策略 A：一图一段</h3>
            <p className="mt-1 text-sm text-slate-500 text-chinese">当两张图展示同一主题的不同方面且直接重叠少时使用。</p>
            <p className="mt-2 text-xs text-slate-400">正文1 = 图A完整描述 → 正文2 = 图B完整描述</p>
          </Card>
          <Card padding="lg" className="border-l-4 border-l-orange-400">
            <h3 className="text-sm font-semibold text-slate-900">策略 B：主题跨图分组</h3>
            <p className="mt-1 text-sm text-slate-500 text-chinese">当两张图共享类别且可以追踪关系时使用。</p>
            <p className="mt-2 text-xs text-slate-400">正文1 = 主题组1（含双图数据）→ 正文2 = 主题组2</p>
          </Card>
        </div>
      </section>

      {/* Sample */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">范文分析 — CO2排放 + 可再生能源</h2>
        <Card padding="lg" className="mt-4">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700 mb-3">
            <Star size={12} weight="fill" /> Band 8.5
          </span>
          <p className="text-sm leading-relaxed text-slate-600 text-chinese">
            折线图：四个地区 1990-2020 CO2排放趋势。柱状图：相同四个地区 2020 年可再生能源占比。
            概述将两者联系起来：可再生能源占比高的地区（欧洲）排放量下降，占比低的地区（东亚）排放量上升。
          </p>
          <div className="mt-4 space-y-3">
            {[
              { part: "正文 1 — 排放趋势（折线图）", content: "东亚CO2排放增长最剧烈（~20亿吨→超100亿吨）。北美温和上升后小幅下降。欧洲2000年代初达峰后持续下降。非洲贡献始终可忽略（低于10亿吨）。" },
              { part: "正文 2 — 可再生能源（柱状图）+ 关联", content: "欧洲：唯一大幅减排的地区，也是可再生能源占比最高（~35%）。北美：~18% 可再生能源。东亚：~12%，非洲：~5%——两者排放持续上升或持续低迷。'这种模式与第一张图观察到的趋势一致'。" },
            ].map((s) => (
              <div key={s.part} className="rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{s.part}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 text-chinese">{s.content}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Cross-referencing language */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">交叉引用表达</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { fn: "交叉引用", expressions: "This pattern is reflected in the second chart, which shows... / This is consistent with the trend observed in..." },
            { fn: "关联", expressions: "There appears to be a correlation between X (Chart A) and Y (Chart B). / This may help to explain why..., as shown in..." },
            { fn: "对比", expressions: "However, the second chart paints a somewhat different picture. / Whereas the line graph suggests..., the bar chart reveals..." },
            { fn: "强化", expressions: "The bar chart reinforces this finding, indicating that... / This lends further support to the pattern identified in Chart A." },
          ].map((c, i) => (
            <ScrollReveal key={c.fn} delay={i * 0.08}>
              <Card padding="md">
                <p className="text-xs font-semibold text-blue-600 uppercase mb-1">{c.fn}</p>
                <p className="text-sm text-slate-600 font-mono">{c.expressions}</p>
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
            { mistake: "对每张图使用错误的语言类型", fix: "条形图用比较语言（非趋势）；折线图用趋势语言" },
            { mistake: "两张图之间没有建立联系", fix: "寻找关系——这正是题目将两张图配对的原因" },
            { mistake: "概述只提及一张图", fix: "概述必须总结两张图" },
            { mistake: "一张图写了一段，另一张只写了两句", fix: "给予大致相等的关注" },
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
    </div>
  );
}
