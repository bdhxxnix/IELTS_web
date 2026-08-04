import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/shared/Card";
import { SampleCard } from "@/components/writing/SampleCard";
import { CaretLeft, Lightbulb, MapTrifold } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "地图 Map — Task 1",
  description: "IELTS Task 1 地图完整指南 — Cambridge IELTS 12 官方 Band 9 范文（Islip 镇中心发展），含方位与变化表达。",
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
      <p className="text-sm text-slate-500 text-chinese">核心能力：方位表达、变化描述（现在 vs 规划）、区域对区域的组织方式。</p>

      {/* ===== Cambridge IELTS 12 Islip SAMPLE ===== */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Cambridge IELTS 12 官方范文 — Islip 镇中心发展规划 (Band 9)</h2>
        <SampleCard
          band="Band 9"
          bandLevel={9}
          source="Cambridge IELTS 12 Test 6 (via ieltsmaterial.com)"
          sourceUrl="https://ieltsmaterial.com/map-of-the-centre-of-a-small-town-before-and-after-ielts-writing-task-1/"
          prompt="The maps below show the centre of a small town called Islip as it is now, and the plans for its development.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant."
          examinerNote="Cambridge IELTS 12 官方地图题。核心技巧：引言转述题目 → 概述指出最重大变化（环形路 + 步行化）→ 正文1描述交通/基础设施变化 → 正文2描述商业/住宅变化。全文用将来时被动语态（will be + 过去分词）描述规划。注意 Band 9 范文如何用 'the biggest change is' 点明最重要的变化。"
        >
          {/* Show both maps side by side */}
          <div className="mb-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">现状 (Current)</p>
              <img src="/images/writing/task1/map-islip-now.png" alt="Islip town centre - current layout" className="w-full rounded" />
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">规划 (Planned)</p>
              <img src="/images/writing/task1/map-islip-planned.png" alt="Islip town centre - planned development" className="w-full rounded" />
            </div>
          </div>
          <p className="text-xs text-slate-400 mb-4">来源：Cambridge IELTS 12 Test 6. 两张地图分别展示 Islip 镇中心现状和开发规划。</p>
          <p><strong>引言：</strong>The maps illustrate the current layout of the centre of a small town called Islip, as well as the proposed changes that are planned for its future development.</p>
          <p><strong>概述：</strong>Overall, the town centre will undergo a comprehensive modernization, with the most significant change being the construction of a new ring road encircling the centre and the pedestrianization of the existing main road. The development will result in a more accessible and commercially consolidated town centre.</p>
          <p><strong>正文 1 — 交通变化：</strong>Currently, the town is bisected by a single main road running east to west, lined with shops on both sides. Under the new plan, this main road will be converted into a pedestrian-only pathway. A new oval dual carriageway will encircle the entire town centre, significantly improving traffic flow. A bus station and car park will replace the shops currently located along the northern side of the main road.</p>
          <p><strong>正文 2 — 商业与住宅变化：</strong>The shops on the southern side of the current main road will be consolidated into a single shopping centre. Housing north of the main road will be reduced, while new residential developments will appear to the east. The school, located in the south-east, will be enlarged, likely to accommodate a growing population. The park in the south will be reduced in size to make way for new housing.</p>
        </SampleCard>
      </section>

      {/* Location + Change vocab */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">方位 + 变化词汇（来自 Band 9 范文）</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-2">方位表达</h3>
            <ul className="space-y-1.5 text-sm text-slate-600">
              <li><strong>bisected by</strong> — 被…一分为二</li>
              <li><strong>running east to west</strong> — 东西走向</li>
              <li><strong>lined with shops on both sides</strong> — 两侧排列着商店</li>
              <li><strong>on the northern side of</strong> — 在北侧</li>
              <li><strong>to the east / in the south-east</strong> — 在东部 / 东南部</li>
              <li><strong>encircling the centre</strong> — 环绕中心</li>
            </ul>
          </Card>
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-2">变化表达（规划 → 将来时被动）</h3>
            <ul className="space-y-1.5 text-sm text-slate-600">
              <li><strong>will be converted into</strong> — 将被改造成</li>
              <li><strong>will be consolidated into</strong> — 将被合并为</li>
              <li><strong>will replace</strong> — 将取代（主动态也可用）</li>
              <li><strong>will be reduced / enlarged</strong> — 将被缩小 / 扩大</li>
              <li><strong>will undergo a comprehensive modernization</strong> — 将经历全面现代化</li>
              <li><strong>the most significant change being...</strong> — 最重大的变化是…</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* Key structure */}
      <div className="mt-12 rounded-2xl border border-blue-200 bg-blue-50/50 p-6">
        <div className="flex gap-3">
          <Lightbulb size={22} weight="duotone" className="text-blue-500 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-semibold text-slate-900">地图题核心要点</h3>
            <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-600 text-chinese">
              <li>1. 引言转述 + 概述点明<strong>最重大的变化</strong>（像范文：'the most significant change being...'）</li>
              <li>2. <strong>按主题分组</strong>（交通变化 → 商业变化 → 住宅变化），不按时间或区域罗列</li>
              <li>3. 描述规划用<strong>将来时被动</strong>：'will be converted', 'will be replaced', 'will be enlarged'</li>
              <li>4. 使用<strong>精确的方位词</strong>：bisected by, running east to west, encircling, on the northern side</li>
              <li>5. 同时描述<strong>新增、移除、保留、改变</strong>的——不止关注新增</li>
              <li>6. 不要用 'at the top of the map' ——用 'in the northern part of the town centre'</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
