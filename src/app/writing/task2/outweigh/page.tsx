import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, Star, Lightbulb, WarningCircle } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "权衡型 Outweigh — Task 2",
  description: "IELTS Task 2 权衡型作文完整指南 — 用标准论证何者更重、范文分析。含官方 Band 8.5 范文。",
};

export default function OutweighPage() {
  return (
    <div>
      <Link href="/writing/task2" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回 Task 2 概览
      </Link>
      <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">权衡型 Outweigh</h1>
      <p className="mt-2 text-sm text-slate-500 text-chinese">
        关键词：&quot;Do the advantages outweigh the disadvantages?&quot;
      </p>
      <p className="mt-1 text-sm text-slate-500 text-chinese">
        与优劣势型的区别：你必须<strong>给出明确的判断</strong>——哪一方更重，为什么。
      </p>

      {/* Sample */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">范文分析 — 旅游业对当地社区的影响</h2>
        <Card padding="lg" className="mt-4">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700 mb-3">
            <Star size={12} weight="fill" /> Band 8.5
          </span>
          <div className="space-y-3">
            {[
              { part: "论点", content: "'虽然国际旅游业的经济理由是令人信服的，但我认为其环境和文化成本——这些通常是不可逆的——最终超过了它给地方经济带来的经济利益。'" },
              { part: "正文 1 — 优势（让步）", content: "旅游业是许多发展中国家最大的外汇来源，在酒店、交通、零售和娱乐等广泛领域创造就业。旅游收入资助了惠及居民和游客的基础设施改善。旅游业是发展引擎——特别是对缺乏自然资源或工业能力的国家。" },
              { part: "正文 2 — 劣势（主要论证）", content: "环境退化是最显而易见的成本。脆弱的生态系统——珊瑚礁、高山草甸、沿海湿地——被大众旅游所需的基础设施破坏或摧毁。更重要的是，吸引游客的文化真实性往往被旅游业自身侵蚀：传统仪式为游客注意力时长而缩短；手工艺品为出口而批量生产而非为当地使用而制作；在最极端的情况下，居民被迫离开家园和社区。" },
              { part: "结论 — 明确的裁决", content: "虽然国际旅游业无可否认地带来短中期经济收益，但我认为这些被文化和环境完整性的永久侵蚀所压倒。只有在旅游业被可持续管理的情况下，这种计算才会改变——遗憾的是，这种模式仍是例外而非常态。" },
            ].map((s) => (
              <div key={s.part} className="rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{s.part}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 text-chinese">{s.content}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Weighing criteria */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">Band 8+ 关键技巧：论证'压过'的标准</h2>
        <p className="mt-2 text-sm text-slate-500 text-chinese">
          你不能只说'劣势更大'——你需要一个<strong>衡量标准</strong>来解释为什么。没有标准 = 断言而非论证。
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { criterion: "永久性", example: "'环境损害通常是不可逆的，而经济利益是暂时的。'" },
            { criterion: "规模", example: "'负面影响影响所有人，而利益仅归属于少数人。'" },
            { criterion: "量级", example: "'污染的公共卫生成本远超污染产业的经济收益。'" },
            { criterion: "时间跨度", example: "'短期经济收益被长期社会成本所压倒。'" },
            { criterion: "受影响人数", example: "'给少数人的利益不能证明对多数人的广泛伤害是正当的。'" },
            { criterion: "根本性", example: "'经济指标可能改善，而真正的福祉却在下降。'" },
          ].map((c) => (
            <Card key={c.criterion} padding="md">
              <p className="text-sm font-semibold text-blue-600">{c.criterion}</p>
              <p className="mt-1 text-sm text-slate-600 text-chinese">{c.example}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Common mistakes */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { mistake: "没有明确裁决——'双方平等'", fix: "必须表明立场；'大致相等'也是一个立场，但需要论证" },
            { mistake: "优劣部分互不关联", fix: "展示为什么一方压倒另一方——使用衡量标准" },
            { mistake: "弱方被写成'稻草人'", fix: "将弱方以最强形式呈现，再解释为什么仍较弱" },
            { mistake: "裁决声明但从不论证", fix: "解释根据什么标准来判断一方更重" },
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
