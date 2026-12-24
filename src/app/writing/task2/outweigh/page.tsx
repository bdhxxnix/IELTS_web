import type { Metadata } from "next";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { SampleCard } from "@/components/writing/SampleCard";
import { PracticeCTA } from "@/components/writing/PracticeCTA";

export const metadata: Metadata = {
  title: "权衡型 Outweigh — Task 2",
  description: "IELTS Task 2 权衡型作文完整指南 — Band 9 范文、衡量标准、论证策略。",
};

export default function OutweighPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">权衡型 Outweigh</h1>
      <p className="mt-2 text-sm text-slate-500 text-chinese">关键词：&quot;Do the advantages outweigh the disadvantages?&quot; · 必须明确给出判断 + 解释<strong>为什么</strong>一方压倒另一方。</p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Band 9 范文 — 电子书 vs 纸质书</h2>
        <SampleCard band="Band 9" bandLevel={9} source="IELTS Liz (ieltsliz.com)" sourceUrl="https://ieltsliz.com/do-the-advantages-outweigh-the-disadvantages/" prompt="In recent years, more and more people are choosing to read e-books rather than paper books. Do the advantages outweigh the disadvantages?" examinerNote="经典权衡型结构：引言明确立场（优势压倒劣势）→ 正文1充分展开优势（容量、便携、即时购买）→ 正文2承认劣势但暗示其较小众（专业书籍难找、屏幕健康影响）→ 结论总结判断。关键技巧：劣势段用的是 'minor drawbacks' 而非 'serious problems'——用形容词暗示你的权衡结果。">
          <p><strong>引言：</strong>An increasing number of people are using e-books as a reading tool, such as a kindle, instead of traditional paper books. I believe there are significant benefits to using e-books over paper books with only a few minor drawbacks.</p>
          <p><strong>正文 1 — 优势（压倒性论证）：</strong>E-books have enormous advantages over the paper book mainly because of the vast number of books that an e-book device can contain. Kindles are able to contain thousands of books which you can categorise and organise on a device that is lighter than a tablet. For people who are travelling or those who want easy access to multiple books, these devices are perfect. Furthermore, e-books can be purchased with the click of a button giving instant access to the book without having to wait for delivery.</p>
          <p><strong>正文 2 — 劣势（承认但弱化）：</strong>On the other hand, there is a downside to choosing an e-book over a paper book. The main issue is that it can be hard to find books on specialist subjects in electronic form. Many specialist and old books are only available as a paper book and can only be found in libraries. Another point to consider is that e-books are yet another device which people are glued to and that does have an impact on eye sight and health in general. It has long been known that people spend too much time on their devices and therefore reading a paper book might actually be preferable from time to time.</p>
          <p><strong>结论：</strong>In conclusion, I think e-books have brought numerous gains to people&apos;s lives through accessibility and convenience, but there are disadvantages that should not be ignored.</p>
        </SampleCard>
        <PracticeCTA promptId="outweigh-ebooks" />
      </section>

      <section className="mt-8"><h2 className="text-lg font-semibold text-slate-900 mb-3">范文精选表达</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <Card padding="md"><h3 className="text-xs font-semibold text-green-700 uppercase mb-2">学术词汇</h3><ul className="space-y-1 text-sm text-slate-600"><li><strong>enormous advantages over</strong> — 对…的巨大优势</li><li><strong>categorise and organise</strong> — 分类整理</li><li><strong>specialist subjects</strong> — 专业学科</li><li><strong>instant access</strong> — 即时获取</li><li><strong>numerous gains</strong> — 众多收益</li></ul></Card>
          <Card padding="md"><h3 className="text-xs font-semibold text-green-700 uppercase mb-2">搭配</h3><ul className="space-y-1 text-sm text-slate-600"><li><strong>with the click of a button</strong> — 一键点击</li><li><strong>have an impact on eye sight</strong> — 对视力的影响</li><li><strong>be glued to a device</strong> — 粘在设备上</li><li><strong>be preferable from time to time</strong> — 偶尔可能更好</li><li><strong>minor drawbacks</strong> — 微小的缺点（用形容词暗示权衡结果）</li></ul></Card>
          <Card padding="md"><h3 className="text-xs font-semibold text-green-700 uppercase mb-2">句型模式</h3><ul className="space-y-1 text-sm text-slate-600"><li><strong>I believe there are significant benefits to... with only a few minor drawbacks</strong></li><li><strong>The main issue is that...</strong></li><li><strong>Another point to consider is that...</strong></li><li><strong>X have brought numerous gains to people&apos;s lives through...</strong></li></ul></Card>
        </div>
      </section>

      <section className="mt-12"><h2 className="text-xl font-semibold text-slate-900">论证'压倒'的标准</h2>
        <p className="mt-1 text-sm text-slate-500 text-chinese">不能说'劣势更大'就完了——需要<strong>衡量标准</strong>解释为什么。</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[{ c: "永久性", ex: "环境损害不可逆，而经济利益是暂时的" },{ c: "规模", ex: "负面影响影响所有人，而利益仅归属少数人" },{ c: "量级", ex: "污染的健康成本远超产业收益" },{ c: "时间跨度", ex: "短期经济收益被长期社会成本压倒" },{ c: "受影响人数", ex: "给少数人的利益不能证明对多数人的伤害正当" },{ c: "根本性", ex: "经济指标改善而真正福祉下降" },].map((w) => (<Card key={w.c} padding="md"><p className="text-sm font-semibold text-blue-600">{w.c}</p><p className="mt-1 text-sm text-slate-600 text-chinese">{w.ex}</p></Card>))}</div>
      </section>

      <section className="mt-12"><h2 className="text-xl font-semibold text-slate-900">常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[{ m: "没有明确裁决——'双方平等'", f: "必须表明立场。'大致相等'也需论证。" },{ m: "优劣部分互不关联", f: "展示为什么一方压倒另一方——使用一个衡量标准。" },{ m: "弱方被写成稻草人", f: "以最强形式呈现弱方，再解释为什么仍较弱。" },{ m: "裁决声明但从未论证为什么", f: "用标准解释：'劣势更重因为它是永久性的，而优势只是暂时的'" },].map((c, i) => (<Card key={i} padding="md" className="border-l-4 border-l-red-300"><div className="flex gap-2"><div className="mt-0.5 h-5 w-5 flex-shrink-0 rounded-full bg-red-100 text-red-500 flex items-center justify-center text-xs font-bold">!</div><div><p className="text-sm font-medium text-red-700">{c.m}</p><p className="mt-1 text-xs text-slate-500 text-chinese"><strong>改正：</strong>{c.f}</p></div></div></Card>))}</div>
      </section>
      
    </div>
  );
}
