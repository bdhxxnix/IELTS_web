import type { Metadata } from "next";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { SampleCard } from "@/components/writing/SampleCard";
import { PracticeCTA } from "@/components/writing/PracticeCTA";

export const metadata: Metadata = {
  title: "问题解决型 Problem & Solution — Task 2",
  description: "IELTS Task 2 问题解决型作文完整指南 — Band 9 范文（Brain Drain）、方案对应策略。",
};

export default function ProblemsPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">问题解决型 Problem & Solution</h1>
      <p className="mt-2 text-sm text-slate-500 text-chinese">关键词：&quot;What problems does this cause? What can be done?&quot; · 关键区分：Causes（原因）≠ Problems（后果）</p>

      <section className="mt-6">
        <Card padding="md" className="border-l-4 border-l-amber-400 bg-amber-50/50"><div className="flex gap-2"><div className="mt-0.5 h-5 w-5 flex-shrink-0 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-xs font-bold">!</div><div><h3 className="text-sm font-semibold text-slate-900">关键区分</h3><p className="mt-1 text-sm text-slate-600 text-chinese"><strong>Causes</strong> = 为什么发生（根源）· <strong>Problems</strong> = 造成的负面后果 · <strong>Solutions</strong> = 应对措施。混淆 = TR 扣分。</p></div></div></Card>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Band 9 范文 — 人才流失 Brain Drain</h2>
        <SampleCard band="Band 9" bandLevel={9} source="IELTS Liz (ieltsliz.com)" sourceUrl="https://ieltsliz.com/ielts-problem-solution-essay-model-answer/" prompt="An increasing number of professionals, such as doctors and teachers, are leaving their own poorer countries to work in developed countries. What problems does this cause? What can be done to deal with this situation?" examinerNote="经典问题解决型结构：引言转述+预告 → 正文1识别问题（发展中国家失去发展动力）→ 正文2提出对应方案（改善工作条件+生活水平）→ 结论总结。关键：方案直接回应问题，不是泛泛而谈。">
          <p><strong>引言：</strong>More and more professionals from developing or underdeveloped countries are choosing to live and work in richer countries. As a result, poorer countries will struggle to develop but this can be tackled by offering more incentives to stay and better living conditions.</p>
          <p><strong>正文 1 — 问题：</strong>The main problem faced by poorer countries due to the brain-drain is that they will struggle to develop and find it difficult to improve their economy as well as living conditions. One of the main ways that a developing country can better themselves is through the skills and dedication of their professionals which is negated when they choose to take their skills to benefit another country. Consequently, less developed countries will not be able to offer their citizens high levels of education or health care, and this in turn will hinder their ability to compete on a global scale.</p>
          <p><strong>正文 2 — 方案：</strong>One effective solution is for their government to encourage professionals to stay by offering better work conditions — increasing wages and investing in state-of-the-art equipment and training. Another possible answer is for poorer countries to offer better standards of living, more tolerance and a positive future as a way to entice their professionals back after they have completed their training abroad. However, these solutions are financially demanding which means poorer governments may have to look to developed countries for aid.</p>
          <p><strong>结论：</strong>In conclusion, poorer countries are unable to develop due to the brain-drain which can only be tackled by enticing professionals to remain in their country of origin through better conditions.</p>
        </SampleCard>
        <PracticeCTA promptId="problem-solution-brain-drain" />
      </section>

      <section className="mt-12"><h2 className="text-xl font-semibold text-slate-900">方案对应策略</h2>
        <div className="mt-4 overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b-2 border-slate-200"><th className="text-left py-2 pr-4 text-xs font-semibold text-slate-500 uppercase">问题类型</th><th className="text-left py-2 pl-4 text-xs font-semibold text-slate-500 uppercase">方案模板</th></tr></thead><tbody className="divide-y divide-slate-100">
          <tr><td className="py-2 pr-4 font-medium">经济/就业</td><td className="py-2 pl-4 text-slate-600">Government investment + tax incentives + retraining programmes</td></tr>
          <tr><td className="py-2 pr-4 font-medium">环境</td><td className="py-2 pl-4 text-slate-600">Stricter regulations + green technology subsidies + international cooperation</td></tr>
          <tr><td className="py-2 pr-4 font-medium">教育</td><td className="py-2 pl-4 text-slate-600">Curriculum reform + teacher training + increased funding</td></tr>
          <tr><td className="py-2 pr-4 font-medium">健康</td><td className="py-2 pl-4 text-slate-600">Public health campaigns + improved access + prevention over treatment</td></tr>
          <tr><td className="py-2 pr-4 font-medium">社会问题</td><td className="py-2 pl-4 text-slate-600">Awareness campaigns + community programmes + legal frameworks</td></tr>
        </tbody></table></div>
      </section>

      <section className="mt-8"><h2 className="text-lg font-semibold text-slate-900 mb-3">范文精选表达</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <Card padding="md"><h3 className="text-xs font-semibold text-green-700 uppercase mb-2">学术词汇</h3><ul className="space-y-1 text-sm text-slate-600"><li><strong>brain-drain</strong> — 人才流失</li><li><strong>negated</strong> — 被否定/抵消</li><li><strong>state-of-the-art equipment</strong> — 最先进的设备</li><li><strong>entice</strong> — 吸引/引诱</li><li><strong>implement these changes</strong> — 实施这些变革</li></ul></Card>
          <Card padding="md"><h3 className="text-xs font-semibold text-green-700 uppercase mb-2">搭配</h3><ul className="space-y-1 text-sm text-slate-600"><li><strong>struggle to develop</strong> — 艰难发展</li><li><strong>hinder their ability to compete</strong> — 阻碍竞争能力</li><li><strong>break the poverty cycle</strong> — 打破贫困循环</li><li><strong>offer incentives to stay</strong> — 提供留下来的激励</li><li><strong>look to developed countries for aid</strong> — 向发达国家寻求援助</li></ul></Card>
          <Card padding="md"><h3 className="text-xs font-semibold text-green-700 uppercase mb-2">句型模式</h3><ul className="space-y-1 text-sm text-slate-600"><li><strong>As a result, poorer countries will struggle to...</strong></li><li><strong>One effective solution is for [谁] to [做什么] by [怎么做]</strong></li><li><strong>This in turn will hinder their ability to...</strong></li><li><strong>However, these solutions are financially demanding</strong></li></ul></Card>
        </div>
      </section>

      <section className="mt-12"><h2 className="text-xl font-semibold text-slate-900">常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[{ m: "混淆 Causes 与 Problems", f: "读题时圈出关键词——问的是 'problems caused' 还是 'causes'？" },{ m: "方案不回应前面提出的问题", f: "检查每个方案是否直接对应前文识别的某个问题" },{ m: "空洞方案：'政府应该解决这个问题'", f: "具体化：谁？怎么做？资金从哪来？预期效果？" },{ m: "只有问题没有方案（或反之）", f: "大致 50/50 或 40/60 分配。两个部分都需要充分展开。" },].map((c, i) => (<Card key={i} padding="md" className="border-l-4 border-l-red-300"><div className="flex gap-2"><div className="mt-0.5 h-5 w-5 flex-shrink-0 rounded-full bg-red-100 text-red-500 flex items-center justify-center text-xs font-bold">!</div><div><p className="text-sm font-medium text-red-700">{c.m}</p><p className="mt-1 text-xs text-slate-500 text-chinese"><strong>改正：</strong>{c.f}</p></div></div></Card>))}</div>
      </section>
      
    </div>
  );
}
