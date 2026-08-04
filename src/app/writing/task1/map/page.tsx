import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/shared/Card";
import { SampleCard } from "@/components/writing/SampleCard";
import { CaretLeft, Lightbulb, MapTrifold } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "地图 Map — Task 1",
  description: "IELTS Task 1 地图完整指南 — 官方范文、空间描述、变化对比。含 IDP 官方范文。",
};

export default function MapPage() {
  return (
    <div>
      <Link href="/writing/task1" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回 Task 1 概览
      </Link>
      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600"><MapTrifold size={22} weight="duotone" /></div>
        <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">地图 Map</h1>
      </div>
      <p className="text-sm text-slate-500 text-chinese">核心能力：方位表达、变化描述（过去 vs 现在）、区域对区域的组织方式。</p>

      {/* ===== IDP SAMPLE ===== */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">官方范文 — Trentville 镇中心变迁 1966 vs 2016 (IDP)</h2>
        <SampleCard
          band="Official Sample"
          bandLevel={8}
          source="IDP IELTS India"
          sourceUrl="https://ieltsidpindia.com/prepare/ielts-academic-writing-task-1"
          prompt="The two maps below show the town centre of Trentville in 1966 and 2016.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant."
          imageUrl="https://images.ctfassets.net/unrdeg6se4ke/6wxR5gYIbr0uBjT3WWAQ5C/37db3847c8aca3c699d0b8ee882590ac/ielts_map_questions.png"
          imageAlt="Two maps showing Trentville town centre in 1966 and 2016"
          examinerNote="这篇范文展现了地图题的关键组织技巧：按区域（而非按时间）分组——北区变化、中区变化、南区变化。使用了过去完成时描述'之前'的状态（had been, had stood），一般过去时描述变化（was replaced, was demolished, was constructed）。"
        >
          <p>
            <strong>引言：</strong>The two maps illustrate the significant changes that took place in the town centre of Trentville between 1966 and 2016.
          </p>
          <p>
            <strong>概述：</strong>Overall, the town centre underwent a dramatic transformation over the five-decade period, shifting from a cultural and religious hub to a predominantly commercial and leisure-oriented district.
          </p>
          <p>
            <strong>正文 1 — 北区和中心区：</strong>In 1966, the northern part of the town centre featured a church, a theatre, and a cinema. By 2016, the cinema and church had been replaced by a subway station and a café, while the theatre had been converted into a hotel. The central amphitheatre, which in 1966 was surrounded by antique shops and cafés, was completely redeveloped into a boutique and eatery by 2016.
          </p>
          <p>
            <strong>正文 2 — 南区和新增设施：</strong>The southern section also experienced considerable alteration. The library and museum that had occupied the south-west corner in 1966 were replaced by a restaurant. The gardens to the south-east were preserved but reduced in size. New additions to the 2016 map included a car park and a casino in the eastern part of the town centre, neither of which had existed fifty years earlier.
          </p>
        </SampleCard>
      </section>

      {/* Location + Change vocab */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">方位 + 变化词汇（含范文例句）</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-2">方位表达</h3>
            <ul className="space-y-1.5 text-sm text-slate-600">
              <li><strong>the northern part of</strong> — 北部</li>
              <li><strong>the central [area]</strong> — 中心区域</li>
              <li><strong>the south-west corner</strong> — 西南角</li>
              <li><strong>to the south-east</strong> — 在东南部</li>
              <li><strong>the eastern part of</strong> — 东部</li>
              <li><strong>surrounded by</strong> — 被…包围</li>
            </ul>
          </Card>
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-2">变化动词</h3>
            <ul className="space-y-1.5 text-sm text-slate-600">
              <li><strong>had been replaced by</strong> — 已被…取代（过去完成时被动）</li>
              <li><strong>had been converted into</strong> — 已被改造成</li>
              <li><strong>was completely redeveloped into</strong> — 被完全重新开发为</li>
              <li><strong>were preserved but reduced</strong> — 被保留但缩小</li>
              <li><strong>new additions included</strong> — 新增设施包括</li>
              <li><strong>neither of which had existed</strong> — 两者在之前都不存在</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* Key structure */}
      <div className="mt-12 rounded-2xl border border-blue-200 bg-blue-50/50 p-6">
        <div className="flex gap-3">
          <Lightbulb size={22} weight="duotone" className="text-blue-500 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-semibold text-slate-900">地图题核心结构</h3>
            <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-600 text-chinese">
              <li>1. 引言 + 概述：不只说'发生了很多变化'——要点明变化的<strong>性质</strong>（如从文化宗教中心转向商业休闲区）</li>
              <li>2. <strong>按区域分组</strong>（北区/中区/南区），不按时间分组——这样读者能形成空间印象</li>
              <li>3. 描述'以前是什么'用<strong>过去完成时</strong>：'the cinema that had occupied this site was replaced...'</li>
              <li>4. 描述'变成了什么'用<strong>一般过去时被动</strong>：'was replaced / was converted / was redeveloped'</li>
              <li>5. 同时描述<strong>新增的、被移除的、保留不变的</strong>三样——不要只写新增</li>
              <li>6. <strong>不要用 'at the top of the map'</strong>——用 'in the northern part of the town centre'</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
