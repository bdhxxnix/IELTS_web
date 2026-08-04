import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, Star, Lightbulb, WarningCircle, Table } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "表格 Table — Task 1",
  description: "IELTS Task 1 表格完整指南 — 数据选择、范围描述、高效比较、范文分析。含官方 Band 8.0 范文。",
};

export default function TablePage() {
  return (
    <div>
      <Link href="/writing/task1" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回 Task 1 概览
      </Link>

      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600"><Table size={22} weight="duotone" /></div>
        <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">表格 Table</h1>
      </div>
      <p className="text-sm text-slate-500 text-chinese">表格数据量最大，选择能力最关键。核心能力：识别模式、比较行列、避免'流水账'。</p>

      {/* Table Strategy */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">表格应对策略</h2>
        <div className="mt-4 space-y-4">
          {[
            { step: 1, title: "阅读结构", desc: "理解行和列的标题——每行代表什么？每列代表什么？单位是什么？" },
            { step: 2, title: "扫描极值", desc: "找出最高值、最低值、最大差距、最一致/最不一致的行或列。" },
            { step: 3, title: "识别模式", desc: "哪些行趋势一致？哪些列有相似的数据特征？按行分析还是按列分析？" },
            { step: 4, title: "形成概述", desc: "根据以上观察形成概述——最重要的 1-2 个总体发现。" },
            { step: 5, title: "选择数据", desc: "选择 4-6 个最有意义的数据点。18 个单元格的表格 ≠ 18 个描述值。" },
          ].map((s) => (
            <Card key={s.step} padding="md" className="flex gap-4">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600 text-sm font-bold">{s.step}</div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{s.title}</p>
                <p className="mt-1 text-sm text-slate-500 text-chinese">{s.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Sample */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">官方范文分析 — 消费者支出 (5国 × 3类)</h2>
        <Card padding="lg" className="mt-4">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700 mb-3">
            <Star size={12} weight="fill" /> Band 8.0
          </span>
          <p className="text-sm leading-relaxed text-slate-600 text-chinese">
            表格展示了五个国家消费者在三大类别（食品/饮料/烟草、服装/鞋类、休闲/教育）上的支出百分比。范文总概述：食品消费占主导，土耳其和爱尔兰支出比例最高。
          </p>
          <div className="mt-4 space-y-3">
            {[
              { part: "正文 1 — 食品/饮料/烟草（主导类）", content: "土耳其最高 (32.1%)，爱尔兰紧随 (28.9%)。瑞典和意大利投入比例显著较低 (15.8% 和 16.4%)。西班牙处于中间 (18.8%)。" },
              { part: "正文 2 — 其余两类合并", content: "服装支出相对一致 (5.4%-9.0%)。休闲/教育始终最低 (1.9%-4.3%)。值得注意：土耳其在所有三个类别中均排名第一或并列第一。" },
            ].map((s) => (
              <div key={s.part} className="rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{s.part}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 text-chinese">{s.content}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-400">
            <strong>关键技巧：</strong>将数值较小的两个类别（服装、休闲/教育）合并为一个段落，而非各自单独一段。展示分析性分组能力。
          </p>
        </Card>
      </section>

      {/* Key Vocabulary */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">关键表达</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { title: "范围描述", items: "ranged from X to Y / varied considerably / showed a narrow range / clustered around" },
            { title: "高效成对比较", items: "respectively / while/whereas / the corresponding figure for / compared with" },
            { title: "极值突出", items: "Notably / The most striking feature / Consistently / Across the board / Without exception" },
            { title: "总结概括", items: "in every case / across all countries / with the exception of / a similar pattern emerged in" },
          ].map((v) => (
            <Card key={v.title} padding="md">
              <h3 className="text-sm font-semibold text-slate-900">{v.title}</h3>
              <p className="mt-2 text-sm text-slate-600 font-mono">{v.items}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { mistake: "逐行描述每个数据", fix: "只选择最重要的数据点（极值、模式、异常值）" },
            { mistake: "没有概述——只报告数据", fix: "在开始描述之前，先陈述最重要的总体模式" },
            { mistake: "随机选数据，缺乏逻辑", fix: "解释为什么选择这些数据点（极值、模式、异常值）" },
            { mistake: "忽略单位", fix: "表格常使用混合单位——仔细阅读标签，确保正确描述" },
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
