import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/shared/Card";
import { SampleCard } from "@/components/writing/SampleCard";
import { CaretLeft, Lightbulb, ChartPie } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "饼图 Pie Chart — Task 1",
  description: "IELTS Task 1 饼图完整指南 — 官方范文、比例表达、分数使用。含 IDP 官方范文。",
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

      {/* ===== IDP SAMPLE ===== */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">官方范文 — 英国人获取国际新闻的渠道 (IDP)</h2>
        <SampleCard
          band="Official Sample"
          bandLevel={8}
          source="IDP IELTS India"
          sourceUrl="https://ieltsidpindia.com/prepare/ielts-academic-writing-task-1"
          prompt="The pie chart below shows the different ways people in the United Kingdom accessed international news in 2019.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant."
          imageUrl="https://images.ctfassets.net/unrdeg6se4ke/2yfI6B6w1VgjEcVLMKANYc/66c26f57d4c14c840e5dee3552a13199/2.png"
          imageAlt="Pie chart: UK international news access methods, 2019"
          examinerNote="这篇范文展现了饼图描述的核心要素：将七种获取方式按比例分组（电视主导、互联网次之、传统媒体边缘）、使用分数和比例表达（'the largest share', 'accounted for', 'made up', 'at just'）、清晰指出了最流行与最不流行的渠道。"
        >
          <p>
            <strong>引言：</strong>The pie chart illustrates the various methods through which people in the United Kingdom accessed international news during 2019.
          </p>
          <p>
            <strong>概述：</strong>Overall, television was by far the most popular medium, while radio and word of mouth constituted the smallest proportions. Internet-based sources collectively represented a significant share, though no single online channel surpassed TV.
          </p>
          <p>
            <strong>正文 1 — 电视（主导）：</strong>Television was the most popular choice, with 43% of people using it to access international news. This represented the single largest share by a considerable margin — more than double the next largest individual category.
          </p>
          <p>
            <strong>正文 2 — 互联网渠道：</strong>Internet-based sources played a substantial role. Social media accounted for 14% of news access, while other internet sources (including news websites and apps) made up 15%. Together, digital platforms represented 29% of all international news consumption.
          </p>
          <p>
            <strong>正文 3 — 传统媒体（边缘）：</strong>Printed newspapers were used by only 8% of people. Radio and word of mouth were the least common methods, at just 4% and 1% respectively. These traditional channels lagged far behind both television and digital alternatives.
          </p>
        </SampleCard>
      </section>

      {/* Key distinction */}
      <section className="mt-12">
        <Card padding="lg" className="border-l-4 border-l-amber-400 bg-amber-50/50">
          <h3 className="text-sm font-semibold text-slate-900">&#9888; 关键区分：百分点 vs 百分比</h3>
          <div className="mt-2 grid gap-2 sm:grid-cols-2 text-sm">
            <div>
              <p className="text-red-600 font-medium">错误</p>
              <p className="text-slate-600">&quot;Coal fell by 15 percent&quot; （45% 减到 30% 不是降了 15%，而是降了 33%）</p>
            </div>
            <div>
              <p className="text-green-600 font-medium">正确</p>
              <p className="text-slate-600">&quot;Coal&apos;s share fell by 15 percentage points, from 45% to 30%&quot;</p>
            </div>
          </div>
        </Card>
      </section>

      {/* Proportion Vocabulary */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">比例表达词汇（含范文例句）</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">核心比例动词</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><strong>accounted for</strong> — &quot;Social media accounted for 14%&quot;</li>
              <li><strong>represented</strong> — &quot;This represented the single largest share&quot;</li>
              <li><strong>made up</strong> — &quot;other internet sources made up 15%&quot;</li>
              <li><strong>constituted</strong> — &quot;radio and word of mouth constituted the smallest proportions&quot;</li>
              <li><strong>was by far the most popular</strong> — 远最流行</li>
            </ul>
          </Card>
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">份额大小描述</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><strong>by a considerable margin</strong> — 以相当大的差距</li>
              <li><strong>more than double the next largest</strong> — 是第二大类的两倍多</li>
              <li><strong>collectively represented</strong> — 合计占</li>
              <li><strong>at just...</strong> — 仅有…（强调小份额）</li>
              <li><strong>lagged far behind</strong> — 远远落后于</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* Structure */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">饼图范文结构分析</h2>
        <div className="mt-4 space-y-3">
          {[
            { part: "引言", content: "转述题目 → 'The pie chart illustrates the various methods through which people in the UK accessed international news...'" },
            { part: "概述", content: "指出分布模式 → 电视占主导，互联网来源次之，传统方法边缘化（概述不含具体数据）" },
            { part: "正文分组", content: "按比例分成三组：电视（43%，绝对主导）、互联网来源（合计 29%，显著份额）、传统媒体（&lt;10%，边缘化）——不是逐个描述七种类别" },
          ].map((s) => (
            <Card key={s.part} padding="md">
              <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{s.part}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 text-chinese">{s.content}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
