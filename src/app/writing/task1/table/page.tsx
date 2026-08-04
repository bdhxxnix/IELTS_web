import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/shared/Card";
import { SampleCard } from "@/components/writing/SampleCard";
import { CaretLeft, Lightbulb, WarningCircle, Table, ArrowsLeftRight } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "表格 Table — Task 1",
  description: "IELTS Task 1 表格完整指南 — 静态与动态双范文，含数据选择策略、高效比较。",
};

export default function TablePage() {
  return (
    <div>
      <Link href="/writing/task1" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6"><CaretLeft size={16} /> 返回 Task 1 概览</Link>
      <div className="flex items-center gap-3 mb-2"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600"><Table size={22} weight="duotone" /></div><h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">表格 Table</h1></div>

      {/* STATIC vs DYNAMIC */}
      <section className="mt-6">
        <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-6">
          <div className="flex gap-3 mb-4"><ArrowsLeftRight size={24} weight="duotone" className="text-blue-500 flex-shrink-0" /><div><h2 className="text-lg font-semibold text-slate-900">静态 vs 动态表格 — 两种策略</h2><p className="mt-1 text-sm text-slate-500 text-chinese">表格数据量最大，先判断类型再选择策略至关重要。</p></div></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card padding="md" className="border-l-4 border-l-blue-400"><h3 className="text-sm font-semibold text-blue-700">静态表格 (Static Table)</h3><p className="mt-1 text-xs text-slate-500 text-chinese"><strong>识别：</strong>只有<strong>一个时间点</strong>。行和列都是类别，不涉及时间变化。</p><p className="mt-1 text-xs text-slate-500 text-chinese"><strong>策略：</strong>纯比较——谁最高、谁最低、哪些差不多。用比较级和最高级。寻找跨行/跨列的模式。不能使用 &apos;increased&apos; 或 &apos;declined&apos;（因为没有之前的数据点）。</p></Card>
            <Card padding="md" className="border-l-4 border-l-orange-400"><h3 className="text-sm font-semibold text-orange-700">动态表格 (Dynamic Table)</h3><p className="mt-1 text-xs text-slate-500 text-chinese"><strong>识别：</strong>包含<strong>时间维度</strong>（如不同年份、不同日期）。数据随时间变化。</p><p className="mt-1 text-xs text-slate-500 text-chinese"><strong>策略：</strong>趋势语言 + 比较语言并用。关注变化幅度（谁增最多、谁减最多）。可以计算增长率或倍数。按变化模式分组（大幅增长组 vs 小幅变化组）。</p></Card>
          </div>
        </div>
      </section>

      {/* SAMPLE 1: STATIC — Cambridge IELTS */}
      <section className="mt-12"><h2 className="text-xl font-semibold text-slate-900 mb-4">静态表格范例 — 五国消费者支出 2002 (Cambridge IELTS)</h2>
        <SampleCard band="Cambridge IELTS · 静态" bandLevel={9} source="Cambridge IELTS Test Book (via ieltsliz.com)" sourceUrl="http://ieltsliz.com/ielts-table-band-9-model-answer/" prompt="The table below gives information about consumer spending on different items in five different countries in 2002.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nPercentage of national consumer expenditure by category — 2002" examinerNote="剑桥官方静态表格。核心技巧：概述指出 Food/Drinks/Tobacco 是主导类别（三倍于其他类别）+ Turkey 支出最高 → 正文1合并描述 Food 大类数据 → 正文2合并 Clothing 和 Leisure（因为它们数值都较小）。将小类别合并而非逐一罗列，这是 Band 7+ 与 Band 6- 的关键区别。">
          <div className="mb-4 rounded-lg border border-slate-200 bg-white p-4"><p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Consumer Spending by Category — 2002 (%)</p>
            <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b-2 border-slate-200 text-left"><th className="py-2 pr-4 text-xs font-semibold text-slate-500">Country</th><th className="py-2 pr-4 text-xs font-semibold text-slate-500 text-right">Food/Drinks/Tobacco</th><th className="py-2 pr-4 text-xs font-semibold text-slate-500 text-right">Clothing/Footwear</th><th className="py-2 text-xs font-semibold text-slate-500 text-right">Leisure/Education</th></tr></thead><tbody className="divide-y divide-slate-100">
              <tr><td className="py-2 pr-4 font-medium text-slate-700">Ireland</td><td className="py-2 pr-4 text-right text-slate-600">28.91%</td><td className="py-2 pr-4 text-right text-slate-600">6.43%</td><td className="py-2 text-right text-slate-600">2.21%</td></tr>
              <tr><td className="py-2 pr-4 font-medium text-slate-700">Italy</td><td className="py-2 pr-4 text-right text-slate-600">16.36%</td><td className="py-2 pr-4 text-right text-amber-600 font-medium">9.00%</td><td className="py-2 text-right text-slate-600">3.20%</td></tr>
              <tr><td className="py-2 pr-4 font-medium text-slate-700">Spain</td><td className="py-2 pr-4 text-right text-slate-600">18.80%</td><td className="py-2 pr-4 text-right text-slate-600">6.51%</td><td className="py-2 text-right text-slate-600">1.98%</td></tr>
              <tr><td className="py-2 pr-4 font-medium text-slate-700">Sweden</td><td className="py-2 pr-4 text-right text-green-600 font-medium">15.77%</td><td className="py-2 pr-4 text-right text-green-600 font-medium">5.40%</td><td className="py-2 text-right text-slate-600">3.22%</td></tr>
              <tr><td className="py-2 pr-4 font-medium text-slate-700">Turkey</td><td className="py-2 pr-4 text-right text-amber-600 font-medium">32.14%</td><td className="py-2 pr-4 text-right text-slate-600">6.63%</td><td className="py-2 text-right text-amber-600 font-medium">4.35%</td></tr>
            </tbody></table></div>
          </div>
          <p><strong>引言：</strong>The table illustrates the proportion of consumer expenditure in five countries on three types of consumer goods in 2002.</p>
          <p><strong>概述（关键段落！）：</strong>Overall, the category of consumer goods that all countries spent most on was food, drinks and tobacco, which was three times higher than on the other types of goods. The outlay of Turkey was generally higher than the other four countries. Leisure and education accounted for the lowest percentages across the board.</p>
          <p><strong>正文 1 — Food &amp; Leisure（极值对比）：</strong>In Turkey, food, drinks and tobacco accounted for 32.14% of consumer spending, the highest proportion recorded. Sweden had the lowest percentage, at 15.77%. Leisure and education attracted under 5% of spending in every country. Turkey&apos;s figure was highest at 4.35%, roughly double that of Spain, which had the lowest at just 1.98%.</p>
          <p><strong>正文 2 — Clothing（中位类别）：</strong>Expenditure on clothing and footwear was notably lower than on food and drink. Italy devoted the highest share to this category at 9%, while Sweden allocated the lowest at 5.40%. The remaining three countries averaged around 6.5%.</p>
        </SampleCard>
      </section>

      {/* SAMPLE 2: DYNAMIC — GP Appointments */}
      <section className="mt-12"><h2 className="text-xl font-semibold text-slate-900 mb-4">动态表格范例 — GP 预约就诊六天变化 (IDP Official)</h2>
        <SampleCard band="IDP Official · 动态" bandLevel={8} source="IDP IELTS India" sourceUrl="https://ieltsidpindia.com/prepare/ielts-academic-writing-task-1" prompt="The table below shows General Practice (GP) appointment attendance in the United Kingdom over six days in January 2020.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant." examinerNote="动态表格。核心技巧：概述指出预约量在周一最高、周日最低，出席率保持稳定 → 正文1聚焦预约量的巨大波动（周日 vs 周一差近300倍） → 正文2聚焦出席率的意外稳定（尽管预约量剧烈变化，出席率始终85-91%）。将表格的两列分开分析是高效的做法。">
          <div className="mb-4 rounded-lg border border-slate-200 bg-white p-4"><p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">GP Appointment Attendance — UK, January 2020</p>
            <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b-2 border-slate-200 text-left"><th className="py-2 pr-4 text-xs font-semibold text-slate-500">Day</th><th className="py-2 pr-4 text-xs font-semibold text-slate-500 text-right">Appointments</th><th className="py-2 pr-4 text-xs font-semibold text-slate-500 text-right">Attended</th><th className="py-2 text-xs font-semibold text-slate-500 text-right">Missed</th></tr></thead><tbody className="divide-y divide-slate-100">
              <tr><td className="py-2 pr-4 font-medium text-slate-700">Sunday 5th</td><td className="py-2 pr-4 text-right text-red-500 font-medium">5,710</td><td className="py-2 pr-4 text-right text-red-500">87%</td><td className="py-2 text-right text-slate-600">6%</td></tr>
              <tr><td className="py-2 pr-4 font-medium text-slate-700">Monday 6th</td><td className="py-2 pr-4 text-right text-green-600 font-medium">1,385,000</td><td className="py-2 pr-4 text-right text-green-600">91%</td><td className="py-2 text-right text-slate-600">4%</td></tr>
              <tr><td className="py-2 pr-4 font-medium text-slate-700">Tuesday 7th</td><td className="py-2 pr-4 text-right text-slate-600">1,174,000</td><td className="py-2 pr-4 text-right text-slate-600">90%</td><td className="py-2 text-right text-slate-600">5%</td></tr>
              <tr><td className="py-2 pr-4 font-medium text-slate-700">Wednesday 8th</td><td className="py-2 pr-4 text-right text-slate-600">1,218,000</td><td className="py-2 pr-4 text-right text-slate-600">91%</td><td className="py-2 text-right text-slate-600">4%</td></tr>
              <tr><td className="py-2 pr-4 font-medium text-slate-700">Thursday 9th</td><td className="py-2 pr-4 text-right text-slate-600">1,208,000</td><td className="py-2 pr-4 text-right text-slate-600">91%</td><td className="py-2 text-right text-green-500">3%</td></tr>
              <tr><td className="py-2 pr-4 font-medium text-slate-700">Friday 10th</td><td className="py-2 pr-4 text-right text-slate-600">1,173,000</td><td className="py-2 pr-4 text-right text-slate-600">91%</td><td className="py-2 text-right text-slate-600">5%</td></tr>
            </tbody></table></div>
          </div>
          <p><strong>引言：</strong>The table presents data on the number of GP appointments made in the United Kingdom over six consecutive days in January 2020, along with the percentages of appointments attended and missed.</p>
          <p><strong>概述：</strong>Overall, the highest number of GP appointments was recorded on Monday, while Sunday had by far the fewest. Attendance rates remained relatively stable across all six days, consistently exceeding 85%.</p>
          <p><strong>正文 1 — 预约量波动：</strong>The volume of appointments varied dramatically across the week. Monday saw the highest figure at 1,385,000, followed closely by Wednesday (1,218,000), Thursday (1,208,000), Tuesday (1,174,000), and Friday (1,173,000). In stark contrast, Sunday recorded only 5,710 appointments — less than 0.5% of Monday&apos;s total.</p>
          <p><strong>正文 2 — 出席率稳定：</strong>Despite the enormous variation in appointment numbers, attendance rates were remarkably consistent. From Monday to Friday, attendance ranged narrowly from 90% to 91%. Sunday recorded a slightly lower rate of 87%. Missed appointments remained low, ranging from 3% on Thursday to 5% on Tuesday and Friday.</p>
        </SampleCard>
      </section>

      {/* Strategy comparison */}
      <section className="mt-12"><h2 className="text-xl font-semibold text-slate-900">静态 vs 动态表格 — 策略对比</h2>
        <div className="mt-4 overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b-2 border-slate-200"><th className="text-left py-2 pr-4 text-xs font-semibold text-slate-500 uppercase">对比维度</th><th className="text-left py-2 px-4 text-xs font-semibold text-blue-600 uppercase">静态表格</th><th className="text-left py-2 pl-4 text-xs font-semibold text-orange-600 uppercase">动态表格</th></tr></thead><tbody className="divide-y divide-slate-100">
          <tr><td className="py-2 pr-4 font-medium">语言类型</td><td className="py-2 px-4 text-slate-600">纯比较：three times higher than, the lowest, roughly double</td><td className="py-2 pl-4 text-slate-600">趋势+比较：varied dramatically, remained stable, in stark contrast</td></tr>
          <tr><td className="py-2 pr-4 font-medium">概述</td><td className="py-2 px-4 text-slate-600">哪一列/行数值最高、分布模式</td><td className="py-2 pl-4 text-slate-600">总体变化方向 + 最稳定的/最波动的维度</td></tr>
          <tr><td className="py-2 pr-4 font-medium">正文组织</td><td className="py-2 px-4 text-slate-600">按类别分组：大数值类别 + 小数值类别</td><td className="py-2 pl-4 text-slate-600">按数据维度分组：波动大的维度 + 稳定的维度</td></tr>
        </tbody></table></div>
      </section>

      {/* Common Mistakes */}
      <section className="mt-12"><h2 className="text-xl font-semibold text-slate-900">常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">{[
          { mistake: "静态表格用了趋势词", fix: "没有时间维度就不能用 increase/decrease。只用 higher/lower/the largest" },
          { mistake: "逐行描述每个数据", fix: "$15 \\times 3$ 的数据表 ≠ 15 个描述值。选极值和模式。" },
          { mistake: "没有概述", fix: "表格的数据量最大，没有概述读者（考官）会淹死在数字里" },
          { mistake: "忽略最重要的关系", fix: "不仅描述每个类别，还要指出类别之间的<strong>关系</strong>（如 Food 始终三倍于其他）" },
        ].map((m, i) => (<Card key={i} padding="md" className="border-l-4 border-l-red-300"><div className="flex gap-2"><WarningCircle size={16} weight="fill" className="text-red-400 flex-shrink-0 mt-0.5" /><div><p className="text-sm font-medium text-red-700">{m.mistake}</p><p className="mt-1 text-xs text-slate-500 text-chinese"><strong>改正：</strong>{m.fix}</p></div></div></Card>))}</div>
      </section>

      {/* Table strategy steps */}
      <section className="mt-12"><h2 className="text-xl font-semibold text-slate-900">表格应对策略</h2>
        <div className="mt-4 space-y-4">{[{ step: 1, title: "判断静态/动态", desc: "看行/列标题——有年份、日期、时间段吗？有 = 动态，没有 = 静态。" },{ step: 2, title: "扫描极值", desc: "最高值、最低值、最大差距、最一致/最不一致的行或列。" },{ step: 3, title: "识别关系", desc: "行与行之间、列与列之间有没有稳定的关系？(如 A 始终三倍于 B)" },{ step: 4, title: "形成概述", desc: "1-2句话概括最重要的整体模式。这是最重要的段落。" },{ step: 5, title: "选择数据", desc: "选 4-8 个最有意义的数据点。绝不能逐行描述！" },].map((s) => (<Card key={s.step} padding="md" className="flex gap-4"><div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600 text-sm font-bold">{s.step}</div><div><p className="text-sm font-semibold text-slate-900">{s.title}</p><p className="mt-1 text-sm text-slate-500 text-chinese">{s.desc}</p></div></Card>))}</div>
      </section>
    </div>
  );
}
