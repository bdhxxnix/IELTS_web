import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { SampleCard } from "@/components/writing/SampleCard";
import { CaretLeft, Star, Lightbulb, WarningCircle, Gear } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "流程图 Process — Task 1",
  description: "IELTS Task 1 流程图完整指南 — 雅思官方 Band 9 范文（制砖流程），含考官评语、被动语态、顺序表达。",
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
      <p className="text-sm text-slate-500 text-chinese">
        核心能力：被动语态（制造流程）、主动语态（自然循环）、精确的阶段动词、逻辑分组。
      </p>

      {/* ===== IELTS OFFICIAL Band 9 SAMPLE ===== */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">雅思官方 Band 9 范文 — 制砖流程（含考官完整评语）</h2>
        <p className="text-sm text-slate-500 mb-4">
          这是雅思官方公布的少数几篇含有完整考官评语的 Band 9 范文之一。来源：
          <a href="https://ieltsonlinepractice.com/diagram-below-shows-the-process-by-which-bricks-are-manufactured/" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline"> IELTS.org 官方样本</a>。
        </p>
        <SampleCard
          band="Band 9（官方考官评定）"
          bandLevel={9}
          source="IELTS.org 官方样本"
          sourceUrl="https://ieltsonlinepractice.com/diagram-below-shows-the-process-by-which-bricks-are-manufactured/"
          prompt="The diagram below shows the process by which bricks are manufactured for the building industry.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant."
          imageUrl="/images/writing/task1/process-bricks.jpg"
          imageAlt="Process diagram: brick manufacturing — digger, metal grid, roller, mould/wire cutter, drying oven, kiln, cooling chamber, packaging, delivery"
          examinerNote="雅思官方考官完整评语（Band 9）：'This response fully satisfies the requirements of the task. All key features of each stage of the process are appropriately and accurately presented. An excellent overview is given at the beginning of the response and this skilfully incorporates part of the rubric, changing the grammatical function, to give a brief summary of the whole process. The message is very easy to read, with seamless cohesion that attracts no attention. Paragraphing, linking and referencing are all skilfully managed. The language used is very fluent and sophisticated. A wide range of vocabulary and structures are used with full flexibility and accuracy. Only rare minor slips can be found and these do not detract from the high rating. This response is a good example of a Band 9 performance.'"
        >
          <p><strong>引言 + 概述：</strong>The process by which bricks are manufactured for the building industry can be outlined in seven consecutive steps. First the raw material, clay, which was just below the surface of soil in certain clay-rich areas has to be dug up by a digger.</p>
          <p><strong>阶段 1 — 原料粉碎与混合：</strong>Then the lumps of clay are placed on a metal grid in order to break up the big chunks of clay into much smaller areas, which fall through the metal grid onto a roller, whose motion further segregates the bits of clay. Sand and water are added to make a homogenous mixture, which is then either formed in moulds or cut into brick-shaped pieces by means of a wire cutter.</p>
          <p><strong>阶段 2 — 干燥与烧制：</strong>Those fresh bricks are then kept in a drying oven for at least 24 and a maximum of 48 hours, several dozens if not hundreds of bricks at a time. The dried bricks are then transferred to a so-called kiln, another type of high temperature oven. First they are kept at a moderate temperature of 200°C-1300°C. This process is followed by cooling down the finished bricks for 48 to 72 hours in a cooling chamber.</p>
          <p><strong>阶段 3 — 包装与交付：</strong>Once the bricks have cooled down and have become hard, they get packaged and delivered to their final destination, be it a building site or storage.</p>
        </SampleCard>
      </section>

      {/* Process Types */}
      <section className="mt-12">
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

      {/* Sequencing language */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">顺序连接词（来自官方 Band 9 范文）</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-2">线性流程</h3>
            <ul className="space-y-1.5 text-sm text-slate-600">
              <li><strong>First,</strong> — 第一步（范文用法）</li>
              <li><strong>Then</strong> — 紧接着（范文用法）</li>
              <li><strong>...which is then...</strong> — 然后被…（范文用法）</li>
              <li><strong>This process is followed by...</strong> — 随后是…</li>
              <li><strong>Once... have..., they get...</strong> — 一旦完成，就…（范文用法）</li>
            </ul>
          </Card>
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-2">阶段分组</h3>
            <ul className="space-y-1.5 text-sm text-slate-600">
              <li><strong>can be outlined in N consecutive steps</strong> — 可分为N个连续步骤（范文用法，含概述功能）</li>
              <li><strong>First the raw material... has to be...</strong> — 原材料必须先…</li>
              <li><strong>in order to...</strong> — 为了…（解释目的）</li>
              <li><strong>be it a building site or storage</strong> — 无论是工地还是仓库（范文结束语，表现灵活性）</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* Passive Voice */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">被动语态 — 流程图核心语法</h2>
        <p className="mt-1 text-sm text-slate-500 text-chinese">以下例句直接来自官方 Band 9 范文。注意被动语态如何避免提及"谁"做的动作——流程图中重要的是发生了什么，不是谁做的。</p>
        <div className="mt-4 space-y-3">
          {[
            { pattern: "一般现在时被动", example: "clay has to be dug up by a digger / the lumps of clay are placed on a metal grid / Sand and water are added" },
            { pattern: "定语从句 + 被动", example: "which is then either formed in moulds or cut into brick-shaped pieces by means of a wire cutter" },
            { pattern: "现在完成时被动", example: "Once the bricks have cooled down and have become hard, they get packaged and delivered..." },
          ].map((g, i) => (
            <ScrollReveal key={g.pattern} delay={i * 0.08}>
              <Card padding="md">
                <p className="text-sm font-semibold text-slate-900">{g.pattern}</p>
                <p className="mt-1 text-sm text-blue-600 font-mono leading-relaxed">{g.example}</p>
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
            { mistake: "机械式排序", fix: "变化：Then / Following this / Once X has been Y-ed / This process is followed by..." },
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
            <h3 className="text-base font-semibold text-slate-900">流程图核心要点</h3>
            <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-600 text-chinese">
              <li>1. <strong>先确定类型</strong>——线性（被动语态）vs 循环（主动语态）</li>
              <li>2. <strong>概述中提阶段数</strong>——像官方范文：'can be outlined in seven consecutive steps'</li>
              <li>3. <strong>分组为阶段（phase）</strong>——不要逐一编号。范文隐性分为：原料准备 → 干燥烧制 → 包装交付</li>
              <li>4. <strong>解释每个阶段的目的</strong>——'in order to break up the big chunks of clay'</li>
              <li>5. <strong>使用图表中的标签</strong>——图表写 'kiln' 就用 'kiln'，写 'digger' 就用 'digger'</li>
              <li>6. <strong>包含精确数据</strong>——范文引用了 24-48 hours, 200°C-1300°C, 48-72 hours</li>
              <li>7. <strong>结论自然地描述最终状态</strong>——'be it a building site or storage'（范文的高分收尾）</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
