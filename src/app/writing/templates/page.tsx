import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, ClipboardText, Lightbulb, WarningCircle } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "写作模板 — 写作备考",
  description: "IELTS 写作灵活模板 — 框架而非脚本。理解架构，自由适应。",
};

const task1Templates = [
  { type: "折线图", structure: "引言（1句）→ 概述（1-2句）→ 正文1：相似趋势组 → 正文2：对比特征组" },
  { type: "柱状图", structure: "引言（1句）→ 概述（分布模式）→ 正文1：高/中值分类 → 正文2：低值/剩余分类" },
  { type: "饼图", structure: "引言（1句）→ 概述（分布集中度）→ 正文1：主导份额 → 正文2：次要份额+变化" },
  { type: "表格", structure: "引言（1句）→ 概述（最重要模式）→ 正文1：分析维度1 → 正文2：分析维度2" },
  { type: "流程图", structure: "引言（1句）→ 概述（阶段数+类型）→ 正文1：阶段组1 → 正文2：阶段组2" },
  { type: "地图", structure: "引言（1句）→ 概述（主要转变）→ 正文1：区域1变化 → 正文2：区域2变化" },
  { type: "混合图", structure: "引言（2句：双图）→ 概述（双图总结+关联）→ 正文1：图A → 正文2：图B+交叉引用" },
];

const task2Templates = [
  { type: "观点型", structure: "引言（立场）→ 让步段 → 主要论证段 → 结论（强化+洞察）" },
  { type: "讨论型", structure: "引言（预告+立场）→ 观点A（公平）→ 观点B（公平）→ 你的意见 → 结论（综合）" },
  { type: "优劣势型", structure: "引言（预告）→ 优势段（2-3点展开）→ 劣势段（2-3点展开）→ 结论（评估）" },
  { type: "问题解决型", structure: "引言 → 问题/原因段 → 方案段（对应问题）→ 结论（谨慎乐观）" },
  { type: "双问题型", structure: "引言（路线图）→ 正文1（回答Q1）→ 正文2（回答Q2）→ 结论（连接）" },
  { type: "权衡型", structure: "引言（裁决预览）→ 弱方（以最强形式）→ 强方（压倒性论证）→ 结论（标准+裁决）" },
  { type: "正负面型", structure: "引言（立场）→ 正面 → 负面 → 结论（有条件的裁决）" },
];

export default function TemplatesPage() {
  return (
    <div>
      <Link href="/writing" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回写作资料库
      </Link>
      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-600"><ClipboardText size={22} weight="duotone" /></div>
        <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">写作模板</h1>
      </div>
      <p className="text-sm text-slate-500 text-chinese">
        <strong>框架，不是脚本。</strong>使用模板理解架构，然后自由适应。考官能识别背诵文本。
      </p>

      {/* Warning */}
      <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/50 p-5">
        <div className="flex gap-2">
          <WarningCircle size={18} weight="fill" className="text-amber-500 flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold text-amber-700">如何使用模板</p>
            <ol className="mt-2 space-y-1 text-sm text-slate-600 text-chinese">
              <li>1. <strong>写作前</strong>阅读框架——理解架构</li>
              <li>2. <strong>写作时</strong>不参考模板——用你自己的话</li>
              <li>3. <strong>写作后</strong>与模板对比——你漏掉了什么结构元素？</li>
              <li>4. <strong>随时间推移，</strong>内化这些模式——模板应该变得不可见</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Task 1 */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">Task 1 — 框架</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {task1Templates.map((t, i) => (
            <ScrollReveal key={t.type} delay={i * 0.05}>
              <Card padding="md">
                <h3 className="text-sm font-semibold text-blue-600">{t.type}</h3>
                <p className="mt-2 text-sm text-slate-600 text-chinese leading-relaxed">{t.structure}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Task 2 */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">Task 2 — 框架</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {task2Templates.map((t, i) => (
            <ScrollReveal key={t.type} delay={i * 0.05}>
              <Card padding="md">
                <h3 className="text-sm font-semibold text-orange-600">{t.type}</h3>
                <p className="mt-2 text-sm text-slate-600 text-chinese leading-relaxed">{t.structure}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
