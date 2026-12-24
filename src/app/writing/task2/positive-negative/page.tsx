import type { Metadata } from "next";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { SampleCard } from "@/components/writing/SampleCard";
import { PracticeCTA } from "@/components/writing/PracticeCTA";

export const metadata: Metadata = {
  title: "正负面型 P/N — Task 2",
  description: "IELTS Task 2 正负面发展型作文完整指南 — Simon 考官 Band 9 范文、平衡论证策略。",
};

export default function PositiveNegativePage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">正负面型 Positive/Negative</h1>
      <p className="mt-2 text-sm text-slate-500 text-chinese">关键词：&quot;Is this a positive or negative development?&quot; · 评估趋势，给出判断。</p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Simon 考官 Band 9 范文 — 独居趋势</h2>
        <SampleCard band="Band 9（考官范文）" bandLevel={9} source="Simon (Ex-IELTS Examiner, ielts-simon.com)" sourceUrl="http://ieltsliz.com/positive-or-negative-development-ielts-model-essay/" prompt="In some countries, many more people are choosing to live alone nowadays than in the past. Do you think this is a positive or negative development?" examinerNote="前考官 Simon 的 13 句 4 段式 Band 9 范文。结构：引言（背景+混合立场）→ 正文1（个人+经济正面）→ 正文2（从相反角度看待——个人孤独+经济压力）→ 结论。关键：采取了 'both positive and negative in equal measure' 的平衡立场——这是有效的正负面型立场之一。">
          <p><strong>引言：</strong>In recent years it has become far more normal for people to live alone, particularly in large cities in the developed world. In my opinion, this trend is having both positive and negative consequences in equal measure.</p>
          <p><strong>正文 1 — 正面（个人+经济）：</strong>The rise in one-person households can be seen as positive for both personal and broader economic reasons. On an individual level, people who choose to live alone may become more independent and self-reliant than those who live with family members. A young adult who lives alone, for example, will need to learn to cook, clean, pay bills and manage his or her budget, all of which are valuable life skills. From an economic perspective, the trend towards living alone will result in greater demand for housing. This is likely to benefit the construction industry, estate agents and a whole host of other companies.</p>
          <p><strong>正文 2 — 负面（反面视角）：</strong>However, the personal and economic arguments given above can be considered from the opposite angle. Firstly, rather than the positive feeling of increased independence, people who live alone may experience feelings of loneliness, isolation and worry. They miss out on the emotional support and daily conversation that family or flatmates can provide, and they must bear the weight of all household bills and responsibilities. Secondly, from the financial point of view, a rise in demand for housing is likely to push up property prices and rents. While this may benefit some businesses, the general population, including those who live alone, will be faced with rising living costs.</p>
          <p><strong>结论：</strong>In conclusion, the increase in one-person households will have both beneficial and detrimental effects on individuals and on the economy.</p>
        </SampleCard>
        <PracticeCTA promptId="positive-negative-living-alone" />
      </section>

      <section className="mt-12"><h2 className="text-xl font-semibold text-slate-900">正负面型两种立场</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Card padding="md" className="border-l-4 border-l-blue-400"><h3 className="text-sm font-semibold text-blue-700">单边立场</h3><p className="mt-1 text-sm text-slate-500 text-chinese">明确说是正面或负面。如 IELTS Liz 社交化在线范文：&apos;this is a negative development which can lead to isolation...&apos;。用 2-3 段论证你的立场。</p></Card>
          <Card padding="md" className="border-l-4 border-l-orange-400"><h3 className="text-sm font-semibold text-orange-700">平衡立场</h3><p className="mt-1 text-sm text-slate-500 text-chinese">说是两者兼有。如 Simon 范文：&apos;both positive and negative in equal measure&apos;。正文1=正面，正文2=负面。结论总结双方。</p></Card>
        </div>
      </section>

      <section className="mt-12"><h2 className="text-xl font-semibold text-slate-900">正负面型短语</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Card padding="md"><h3 className="text-xs font-semibold text-blue-600 uppercase mb-2">正面评价</h3><ul className="space-y-1 text-sm text-slate-600"><li>This is a welcome development in that...</li><li>This trend has brought numerous gains.</li><li>can be seen as positive for both... and...</li></ul></Card>
          <Card padding="md"><h3 className="text-xs font-semibold text-blue-600 uppercase mb-2">负面评价</h3><ul className="space-y-1 text-sm text-slate-600"><li>This is a negative development which can lead to...</li><li>This trend is concerning because...</li><li>The negative ramifications are likely to intensify.</li></ul></Card>
          <Card padding="md"><h3 className="text-xs font-semibold text-blue-600 uppercase mb-2">混合评价</h3><ul className="space-y-1 text-sm text-slate-600"><li>both positive and negative in equal measure</li><li>can be considered from the opposite angle</li><li>The net effect depends largely on...</li></ul></Card>
        </div>
      </section>

      <section className="mt-8"><h2 className="text-lg font-semibold text-slate-900 mb-3">范文精选表达</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <Card padding="md"><h3 className="text-xs font-semibold text-green-700 uppercase mb-2">学术词汇</h3><ul className="space-y-1 text-sm text-slate-600"><li><strong>self-reliant</strong> — 自力更生的</li><li><strong>in equal measure</strong> — 同等程度地</li><li><strong>emotional support</strong> — 情感支持</li><li><strong>bear the weight of</strong> — 承担…的重量</li><li><strong>detrimental effects</strong> — 有害影响</li></ul></Card>
          <Card padding="md"><h3 className="text-xs font-semibold text-green-700 uppercase mb-2">搭配</h3><ul className="space-y-1 text-sm text-slate-600"><li><strong>become more independent and self-reliant</strong> — 变得更独立和自力更生</li><li><strong>miss out on the emotional support</strong> — 错过情感支持</li><li><strong>push up property prices and rents</strong> — 推高房价和租金</li><li><strong>a whole host of other companies</strong> — 大量其他公司</li><li><strong>be faced with rising living costs</strong> — 面临上涨的生活成本</li></ul></Card>
          <Card padding="md"><h3 className="text-xs font-semibold text-green-700 uppercase mb-2">句型模式</h3><ul className="space-y-1 text-sm text-slate-600"><li><strong>In my opinion, this trend is having both positive and negative consequences in equal measure</strong></li><li><strong>X can be seen as positive for both personal and broader economic reasons</strong></li><li><strong>However, the arguments given above can be considered from the opposite angle</strong></li><li><strong>While this may benefit..., the general population will be faced with...</strong></li></ul></Card>
        </div>
      </section>

      <section className="mt-12"><h2 className="text-xl font-semibold text-slate-900">常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[{ m: "描述趋势但不评价", f: "必须判断它是好是坏——不是仅描述。用 evaluative language。" },{ m: "评估错误的对象", f: "评估的是 SHIFT/TREND（转变/趋势本身），不是评估事物" },{ m: "立场不一致——引言说正面，正文又说负面", f: "可以平衡，但立场必须从引言到结论一致" },{ m: "没有考虑时间维度或多利益相关者", f: "短期正面可能长期负面。消费者受益可能工人受损。提及这些复杂性。" },].map((c, i) => (<Card key={i} padding="md" className="border-l-4 border-l-red-300"><div className="flex gap-2"><div className="mt-0.5 h-5 w-5 flex-shrink-0 rounded-full bg-red-100 text-red-500 flex items-center justify-center text-xs font-bold">!</div><div><p className="text-sm font-medium text-red-700">{c.m}</p><p className="mt-1 text-xs text-slate-500 text-chinese"><strong>改正：</strong>{c.f}</p></div></div></Card>))}</div>
      </section>
      
    </div>
  );
}
