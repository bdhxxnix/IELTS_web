import type { Metadata } from "next";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { SampleCard } from "@/components/writing/SampleCard";

export const metadata: Metadata = {
  title: "双问题型 Two-Part — Task 2",
  description: "IELTS Task 2 双问题型作文完整指南 — British Council Band 9 范文（远程办公）、平衡回答策略。",
};

export default function TwoPartPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">双问题型 Two-Part</h1>
      <p className="mt-2 text-sm text-slate-500 text-chinese">关键词：两个明确的问题（如 &quot;Why is this? Is this positive or negative?&quot;）· 两个问题都需要充分回答。</p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">British Council Band 9 范文 — 远程办公趋势</h2>
        <SampleCard band="Band 9" bandLevel={9} source="British Council (via Save My Exams)" sourceUrl="https://www.savemyexams.com/academic/ielts/british-council/26/writing/revision-notes/academic-writing-task-2/two-part-question-essays/model-answers/" prompt="More and more people want to work from home. Why is this happening? Is this a positive or negative trend?" examinerNote="British Council 官方 Band 9 范文，261 词。标准四段结构：引言 → 正文1 回答 Q1（原因：技术进步 + 灵活性需求）→ 正文2 回答 Q2（正负面：社交减少但工作生活平衡改善，总体正面）→ 结论总结。关键：两个问题都得到了充分的、平衡的回答。">
          <p><strong>引言：</strong>Many people nowadays prefer to work remotely rather than in a traditional office environment. There are several reasons for this, and I believe that the shift towards remote work is more advantageous than harmful.</p>
          <p><strong>正文 1 — 回答 Q1（原因）：</strong>Turning to the causes, one possible explanation is that advances in technology have made remote work much easier and more efficient. High-speed internet and communication tools allow employees to collaborate effectively without being physically present in an office. Additionally, many workers are attracted by the flexibility that working from home offers, as they can manage their time more independently and avoid long commutes. For example, employees who work remotely can save several hours each week that would otherwise be spent travelling. As a result, this trend has become increasingly popular across many industries.</p>
          <p><strong>正文 2 — 回答 Q2（正负面+立场）：</strong>When it comes to the effects, working from home does have some drawbacks, although it also brings a number of benefits. On the negative side, it may result in reduced social interaction and weaker communication between colleagues, making some employees feel isolated or less connected to their team. However, remote work can also improve work-life balance and reduce stress levels, as people have more control over their schedules. This often leads to higher job satisfaction and, in some cases, increased productivity. For these reasons, I believe that the overall impact of working from home is positive.</p>
          <p><strong>结论：</strong>In conclusion, the rise in remote work can largely be attributed to technological developments and the desire for greater flexibility. While it may create some challenges, I believe that it is generally a beneficial development for many workers.</p>
        </SampleCard>
      </section>

      <section className="mt-12"><h2 className="text-xl font-semibold text-slate-900">双问题型结构要点</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Card padding="md"><h3 className="text-sm font-semibold text-slate-900">Q1（原因/因素）</h3><p className="mt-1 text-sm text-slate-500 text-chinese">开头用 &quot;Turning to the causes...&quot; 或 &quot;There are several reasons for...&quot; — 2-3 个原因，每个有解释和例子。</p></Card>
          <Card padding="md"><h3 className="text-sm font-semibold text-slate-900">Q2（评价/措施）</h3><p className="mt-1 text-sm text-slate-500 text-chinese">开头用 &quot;When it comes to the effects...&quot; 或 &quot;As for whether...&quot; — 给出明确立场，即使承认双方。</p></Card>
        </div>
      </section>

      <section className="mt-12"><h2 className="text-xl font-semibold text-slate-900">常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[{ m: "只完整回答一个问题，另一个草草带过", f: "写前列提纲，为每个问题分配大致相等的字数" },{ m: "两个问题的答案混在同一段", f: "正文1 = Q1，正文2 = Q2。清晰分离。" },{ m: "不读题——没数有几个问号", f: "先圈出所有问号，确定需要回答的问题数量。常有两个问题。" },{ m: "Q2 没有明确立场", f: "'Is this positive or negative?' 必须选择一边或明确说混合——不能回避。" },].map((c, i) => (<Card key={i} padding="md" className="border-l-4 border-l-red-300"><div className="flex gap-2"><div className="mt-0.5 h-5 w-5 flex-shrink-0 rounded-full bg-red-100 text-red-500 flex items-center justify-center text-xs font-bold">!</div><div><p className="text-sm font-medium text-red-700">{c.m}</p><p className="mt-1 text-xs text-slate-500 text-chinese"><strong>改正：</strong>{c.f}</p></div></div></Card>))}</div>
      </section>
    </div>
  );
}
