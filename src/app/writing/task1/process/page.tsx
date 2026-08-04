import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, Star, Lightbulb, WarningCircle, Gear } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "流程图 Process — Task 1",
  description: "IELTS Task 1 流程图完整指南 — 线性与循环、被动语态、顺序语言。含官方 Band 8.5+ 范文。",
};

export default function ProcessPage() {
  return (
    <div>
      <Link href="/writing/task1" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回 Task 1 概览
      </Link>

      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600"><Gear size={22} weight="duotone" /></div>
        <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">流程图 Process</h1>
      </div>
      <p className="text-sm text-slate-500 text-chinese">核心能力：被动语态（制造流程）、主动语态（自然循环）、精确的阶段动词、逻辑分组。</p>

      {/* Process Types */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">三种流程图类型</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            { type: "线性 (制造)", example: "制砖、咖啡生产、塑料回收", voice: "被动语态", tense: "一般现在时被动" },
            { type: "循环 (自然)", example: "水循环、碳循环、蝴蝶生命周期", voice: "主动语态", tense: "一般现在时主动" },
            { type: "系统/流程", example: "水力发电、中央供暖系统", voice: "混合", tense: "主动 + 被动混合" },
          ].map((t) => (
            <Card key={t.type} padding="md" className="border-l-4 border-l-blue-400">
              <h3 className="text-sm font-semibold text-slate-900">{t.type}</h3>
              <p className="mt-1 text-xs text-slate-500">{t.example}</p>
              <div className="mt-2 flex gap-2">
                <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-600">{t.voice}</span>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{t.tense}</span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Sample: Brick Manufacturing */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">范文分析 — 制砖流程 (线性)</h2>
        <Card padding="lg" className="mt-4">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700 mb-3">
            <Star size={12} weight="fill" /> Band 8.5
          </span>
          <p className="text-sm leading-relaxed text-slate-600 text-chinese">
            概述将七个阶段分为三个逻辑阶段：原料准备、成型干燥、烧制完成。全文使用被动语态。
          </p>
          <div className="mt-4 space-y-3">
            {[
              { part: "阶段 1 — 原料准备", content: "用挖掘机从地面取土 → 通过金属格栅去除杂质 → 与沙和水混合形成可加工稠度 → 压入模具或用钢丝切割成砖形。" },
              { part: "阶段 2 — 干燥与烧制", content: "在干燥炉中放置 24-48 小时去除水分 → 转入窑炉，先 200°C-980°C 初烧 → 870°C-1300°C 高温再烧 → 冷却 48-72 小时 → 包装并运送至目的地。" },
            ].map((s) => (
              <div key={s.part} className="rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{s.part}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 text-chinese">{s.content}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Sequencing language */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">顺序连接词</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-2">线性流程</h3>
            <ul className="space-y-1.5 text-sm text-slate-600">
              <li><strong>Initially, / At the beginning,</strong> — 第一阶段</li>
              <li><strong>Subsequently, / Following this,</strong> — 下一阶段</li>
              <li><strong>Once X has been Y-ed, / After X is Y-ed,</strong> — 阶段完成后</li>
              <li><strong>Meanwhile, / At the same time,</strong> — 并行阶段</li>
              <li><strong>Ultimately, / Finally, / In the final stage,</strong> — 最后阶段</li>
            </ul>
          </Card>
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-2">循环流程</h3>
            <ul className="space-y-1.5 text-sm text-slate-600">
              <li><strong>The cycle begins when...</strong> — 描述起点</li>
              <li><strong>As X does Y, Z occurs.</strong> — 因果关系</li>
              <li><strong>This in turn leads to...</strong> — 连锁反应</li>
              <li><strong>..., after which the process repeats.</strong> — 循环结束</li>
              <li><strong>..., at which point the cycle begins anew.</strong> — 循环重启</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* Grammar focus: Passive */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">被动语态 — 流程图核心语法</h2>
        <div className="mt-4 space-y-3">
          {[
            { pattern: "一般现在时被动", example: "The clay is extracted using a mechanical digger. / The bricks are then placed in a drying oven." },
            { pattern: "目的从句", example: "The clay is passed through a metal grid in order to remove impurities. / Water is added so that the mixture achieves the right consistency." },
            { pattern: "分词从句 (完成式)", example: "Having been dried for 24 hours, the bricks are ready for firing. / Once cooled, the bricks are packaged." },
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
            { mistake: "制造流程使用主动语态", fix: "'They extract the clay...' → 'The clay is extracted...'" },
            { mistake: "自然循环使用被动语态", fix: "'Water is evaporated by the sun...' → 'Water evaporates...'" },
            { mistake: "机械式排序", fix: "变化：Subsequently, / Following this, / Once X has been Y-ed, / The next stage involves..." },
            { mistake: "忽略副产品和废料", fix: "描述输出结果，不仅描述输入材料" },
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
              <li>1. 先确定类型——线性（被动语态）vs 循环（主动语态）</li>
              <li>2. 数清楚阶段数——概述中应该提到</li>
              <li>3. 将阶段分组为阶段（phase）——这是高水平思维的体现</li>
              <li>4. 不要只编号——'The first stage is... The second stage is...' → Band 5-6 特征</li>
              <li>5. 解释每个阶段的<strong>目的</strong>——不只是发生了什么，还有为什么这样做</li>
              <li>6. 使用图表中的标签——图表上写 'hopper' 就用 'hopper'</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
