import type { Metadata } from "next";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { SampleCard } from "@/components/writing/SampleCard";
import { PracticeCTA } from "@/components/writing/PracticeCTA";

export const metadata: Metadata = {
  title: "优劣势型 Adv & Disadv — Task 2",
  description: "IELTS Task 2 优劣势型作文完整指南 — Band 9 范文、短语库、语法模式。",
};

export default function AdvantagesPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">优劣势型 Adv & Disadv</h1>
      <p className="mt-2 text-sm text-slate-500 text-chinese">关键词：&quot;What are the advantages and disadvantages?&quot; · 注意与权衡型（Outweigh）区分——本类型不需明确裁决哪方更重。</p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Band 9 范文 — 线上购物取代实体店</h2>
        <SampleCard band="Band 9" bandLevel={9} source="ieltstrainingcamp.com" sourceUrl="https://www.ieltstrainingcamp.com/es/guides/ielts-advantages-disadvantages-essay-band-9-sample" prompt="In many cities, traditional physical retail shops are being replaced by online shopping. What are the advantages and disadvantages of this development?" examinerNote="四项全满9分（TR/CC/LR/GRA）。关键亮点：优势段和劣势段各有 2-3 个充分发展的论点（非罗列），额外加入评估段权衡双方并给出政策建议（这是 Band 8→9 的区分），结论不重复引言。284 词精心打磨。">
          <p><strong>引言：</strong>The shift from physical retail to e-commerce represents one of the defining economic shifts of the past decade. While this transition offers meaningful benefits to consumers and businesses alike, it also carries significant disadvantages that must be weighed carefully.</p>
          <p><strong>优势段：</strong>E-commerce offers unparalleled convenience — consumers can compare products, read detailed reviews, and complete purchases within minutes, unconstrained by geography or opening hours. Small businesses gain access to global customer bases. Lower operating overheads — no rent for prime high-street locations, reduced staffing costs — translate into more competitive pricing.</p>
          <p><strong>劣势段：</strong>Rising town-centre vacancy rates erode community fabric as shops that once served as social hubs close. The workforce effects are felt most acutely by lower-skilled retail, delivery, and warehousing workers, many of whom lack the resources or digital literacy to retrain. Additionally, the environmental costs of individual deliveries and single-use packaging create a growing carbon footprint.</p>
          <p><strong>评估 + 结论：</strong>These disadvantages do not nullify the gains of e-commerce, but unmanaged digitalisation of retail creates structural inequalities and accelerates urban decline. Targeted tax incentives for local bricks-and-mortar retailers, alongside policies that encourage responsible digital commerce, are essential. While online shopping has transformed consumption for the better, its wider social and environmental costs require deliberate policy intervention.</p>
        </SampleCard>
        <PracticeCTA promptId="adv-disadv-online-shopping" />
      </section>

      {/* Expressions from the Essay */}
      <section className="mt-8"><h2 className="text-lg font-semibold text-slate-900 mb-3">范文精选表达</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <Card padding="md"><h3 className="text-xs font-semibold text-green-700 uppercase mb-2">学术词汇</h3><ul className="space-y-1 text-sm text-slate-600"><li><strong>unparalleled convenience</strong> — 无与伦比的便利</li><li><strong>operating overheads</strong> — 运营成本</li><li><strong>vacancy rates</strong> — 空置率</li><li><strong>structural inequalities</strong> — 结构性不平等</li><li><strong>deliberate policy intervention</strong> — 有意的政策干预</li><li><strong>digital literacy</strong> — 数字素养</li></ul></Card>
          <Card padding="md"><h3 className="text-xs font-semibold text-green-700 uppercase mb-2">搭配</h3><ul className="space-y-1 text-sm text-slate-600"><li><strong>erode community fabric</strong> — 侵蚀社区结构</li><li><strong>translate into more competitive pricing</strong> — 转化为更有竞争力的定价</li><li><strong>create a growing carbon footprint</strong> — 产生日益增长的碳足迹</li><li><strong>accelerate urban decline</strong> — 加速城市衰退</li><li><strong>gain access to global customer bases</strong> — 获得全球客户群</li></ul></Card>
          <Card padding="md"><h3 className="text-xs font-semibold text-green-700 uppercase mb-2">句型模式</h3><ul className="space-y-1 text-sm text-slate-600"><li><strong>While this transition offers..., it also carries...</strong></li><li><strong>The effects are felt most acutely by...</strong></li><li><strong>These disadvantages do not nullify the gains of...</strong></li><li><strong>X requires deliberate policy intervention</strong></li></ul></Card>
        </div>
      </section>

      <section className="mt-12"><h2 className="text-xl font-semibold text-slate-900">优劣势型短语库</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Card padding="md"><h3 className="text-xs font-semibold text-blue-600 uppercase mb-2">引入优势</h3><ul className="space-y-1 text-sm text-slate-600"><li>One of the primary benefits is...</li><li>X offers unparalleled convenience.</li><li>A key advantage is that...</li><li>Perhaps the most significant merit...</li></ul></Card>
          <Card padding="md"><h3 className="text-xs font-semibold text-blue-600 uppercase mb-2">引入劣势</h3><ul className="space-y-1 text-sm text-slate-600"><li>However, X is not without its drawbacks.</li><li>These benefits come at a steep price.</li><li>A more insidious problem is that...</li><li>Critics of X point to...</li></ul></Card>
          <Card padding="md"><h3 className="text-xs font-semibold text-blue-600 uppercase mb-2">权衡/评估</h3><ul className="space-y-1 text-sm text-slate-600"><li>These disadvantages do not nullify...</li><li>On balance, the advantages appear to outweigh...</li><li>The benefits and drawbacks are finely balanced.</li><li>This requires deliberate policy intervention.</li></ul></Card>
        </div>
      </section>

      <section className="mt-12"><h2 className="text-xl font-semibold text-slate-900">常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[{ m: "只罗列不发展（'优势一...优势二...优势三...'）", f: "选 2 个最强的优势 + 2 个最强的劣势，每个充分展开——解释 + 例子 + 影响" },{ m: "优势段 80%，劣势段 20%", f: "给予大致相等的空间，否则 TR 扣分" },{ m: "结论只重复 'both sides have merit'", f: "加上前瞻性观察或政策建议，如范文所示" },{ m: "混淆优劣势型与权衡型", f: "仔细读题——如果没有 'outweigh'，就不需要裁决哪方更重" },].map((c, i) => (<Card key={i} padding="md" className="border-l-4 border-l-red-300"><div className="flex gap-2"><div className="mt-0.5 h-5 w-5 flex-shrink-0 rounded-full bg-red-100 text-red-500 flex items-center justify-center text-xs font-bold">!</div><div><p className="text-sm font-medium text-red-700">{c.m}</p><p className="mt-1 text-xs text-slate-500 text-chinese"><strong>改正：</strong>{c.f}</p></div></div></Card>))}</div>
      </section>
      
    </div>
  );
}
