import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/shared/Card";
import { SampleCard } from "@/components/writing/SampleCard";
import { PracticeCTA } from "@/components/writing/PracticeCTA";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Lightbulb } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "讨论型 Discussion — Task 2",
  description: "IELTS Task 2 讨论型作文完整指南 — 官方范文、公正呈现双方、综合观点。含 IDP 官方范文。",
};

export default function DiscussionPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">讨论型 Discussion</h1>
      <p className="mt-2 text-sm text-slate-500 text-chinese">
        关键词：&quot;Discuss both views and give your opinion.&quot; 与观点型的区别：必须<strong>公平呈现双方</strong>，然后给出自己的意见。
      </p>

      {/* ===== IDP SAMPLE ===== */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">官方范文 — 动物园是否应该关闭 (IDP Official)</h2>
        <SampleCard
          band="Official Sample (est. Band 8+)"
          bandLevel={8}
          source="IDP IELTS Vietnam"
          sourceUrl="https://ielts.idp.com/vietnam/about/news-and-articles/article-ielts-writing-task-2-discussion-essay/en-gb"
          prompt="Some people think that zoos are cruel and should be closed down. Others believe that zoos can help protect wild animals.

Discuss both views and give your opinion."
          examinerNote="IDP 官方指南指出讨论型作文最常见的错误是：忘记给出自己的意见（这直接损害 Task Response 得分）、对双方分析不平衡、以及结论中没有综合双方观点。这篇范文的结构是讨论型的标准模板：引言 → 正文1（你不同意的一方）→ 正文2（你同意的一方）→ 结论（综合双方 + 明确立场）。"
        >
          <p>
            <strong>引言：</strong>The role of zoos in modern society has become a contentious issue. While some argue that zoos play a vital role in preserving endangered species, others contend that keeping animals in captivity is fundamentally inhumane. In my view, although zoos have contributed to conservation efforts, the suffering inflicted on animals in substandard facilities means they should not continue in their current form.
          </p>
          <p>
            <strong>正文 1 — 动物园的保护作用（你不同意的一方——但要公正呈现）：</strong>There is no denying that zoos have achieved notable successes in wildlife conservation. Many zoos run captive breeding programmes that have saved species from the brink of extinction. For instance, the golden lion tamarin, a small monkey native to Brazil, was nearly wiped out by deforestation. Coordinated breeding efforts across several zoos worldwide helped restore its population, with some individuals eventually reintroduced into protected areas of their natural habitat. Without zoos, this species might no longer exist.
          </p>
          <p>
            <strong>正文 2 — 动物园的残忍性（你同意的一方）：</strong>However, the conservation argument, however valid, does not justify the conditions in which many zoo animals are kept. In numerous facilities around the world, animals are confined to cramped enclosures that bear no resemblance to their natural environments. Large mammals such as lions and elephants are often observed pacing repetitively — a recognised sign of psychological distress. Birds of prey are kept in enclosures too small to allow flight. These conditions cause genuine suffering, both physical and psychological, that cannot be justified by the conservation benefits alone.
          </p>
          <p>
            <strong>结论：</strong>In conclusion, while zoos have made genuine contributions to species preservation, the physical and emotional harm caused by inadequate living conditions is unacceptable. I believe that zoos should either be required to meet rigorous welfare standards that prioritise animal well-being, or they should not be permitted to operate.
          </p>
        </SampleCard>
        <PracticeCTA promptId="discussion-zoos" />
      </section>

      {/* Fair presentation comparison */}
      <section className="mt-12">
        <Card padding="lg" className="border-l-4 border-l-amber-400 bg-amber-50/50">
          <h3 className="text-sm font-semibold text-slate-900">讨论型核心对比：公平呈现 vs 不公平呈现</h3>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 text-sm">
            <div>
              <p className="text-red-600 font-medium mb-1">Band 6（不公平）</p>
              <p className="text-slate-600">&quot;Some people wrongly think...&quot;</p>
              <p className="text-slate-600">&quot;This argument makes no sense...&quot;</p>
              <p className="text-slate-600">只呈现弱化版本的对方观点（稻草人）</p>
            </div>
            <div>
              <p className="text-green-600 font-medium mb-1">Band 8+（公平）</p>
              <p className="text-slate-600">正文1 以 &quot;There is no denying that zoos have achieved notable successes&quot; 开头</p>
              <p className="text-slate-600">用真实案例（金狮面狨）支持对方观点</p>
              <p className="text-slate-600">把对方观点最强有力的版本呈现出来</p>
            </div>
          </div>
        </Card>
      </section>

      {/* Key lessons */}
      <div className="mt-12 rounded-2xl border border-blue-200 bg-blue-50/50 p-6">
        <div className="flex gap-3">
          <Lightbulb size={22} weight="duotone" className="text-blue-500 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-semibold text-slate-900">讨论型作文核心要点</h3>
            <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-600 text-chinese">
              <li>1. <strong>正文1 写你不同意的一方</strong>——但要给它最强的论证和最具体的例子</li>
              <li>2. <strong>正文2 写你同意的一方</strong>——更详细地发展，但不要诋毁另一方</li>
              <li>3. <strong>引言必须包含你的立场</strong>——不要让考官等到最后才知道你怎么想</li>
              <li>4. <strong>结论要综合而非重复</strong>——不要只是说 &quot;双方都有道理&quot;，要有自己的判断</li>
              <li>5. <strong>每个段落有清晰的论点</strong>——IDP 范文正文1的论点 = 动物园在保护方面有成就</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Functional Phrases for Discussion Essays */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">讨论型专属短语库</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Card padding="md"><h3 className="text-xs font-semibold text-blue-600 uppercase mb-2">引入观点 A</h3><ul className="space-y-1 text-sm text-slate-600"><li>Some observers contend that...</li><li>One school of thought holds that...</li><li>There are those who argue...</li><li>Proponents of [X] maintain that...</li><li>Advocates point to...</li></ul></Card>
          <Card padding="md"><h3 className="text-xs font-semibold text-blue-600 uppercase mb-2">引入观点 B</h3><ul className="space-y-1 text-sm text-slate-600"><li>However, an opposing view contends...</li><li>On the other side of this debate...</li><li>A contrasting perspective is offered by...</li><li>Critics counter that...</li><li>Opponents of this position argue...</li></ul></Card>
          <Card padding="md"><h3 className="text-xs font-semibold text-blue-600 uppercase mb-2">综合/给出意见</h3><ul className="space-y-1 text-sm text-slate-600"><li>Both perspectives have merit.</li><li>While neither view is without weakness...</li><li>The most balanced assessment is...</li><li>In my view, the evidence favours...</li><li>Rather than seeing these as mutually exclusive...</li></ul></Card>
        </div>
      </section>

      {/* Grammar for Discussion */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">Task 2 通用高分语法</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { p: "While / Whereas 对比", ex: "While some argue that zoos play a vital role in preserving endangered species, others contend that keeping animals in captivity is fundamentally inhumane." },
            { p: "There is no denying that...", ex: "There is no denying that zoos have achieved notable successes in wildlife conservation. (先承认对方观点——让后续反驳更有力)" },
            { p: "However + 形容词 + 名词", ex: "However, the conservation argument, however valid, does not justify the conditions in which many zoo animals are kept." },
            { p: "such... that... / so... that...", ex: "Animals are confined to cramped enclosures that bear no resemblance to their natural environments." },
            { p: "either... or...", ex: "Zoos should either be required to meet rigorous welfare standards, or they should not be permitted to operate." },
            { p: "Not only... but also...", ex: "Not only does this cause physical suffering, but it also inflicts psychological harm on the animals." },
          ].map((g, i) => (
            <ScrollReveal key={g.p} delay={i * 0.06}><Card padding="md"><p className="text-sm font-semibold text-slate-900">{g.p}</p><p className="mt-1 text-xs text-blue-600 font-mono leading-relaxed">{g.ex}</p></Card></ScrollReveal>
          ))}
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">讨论型常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { m: "用 80% 篇幅写同意的一方，另一方只用 20%", f: "对双方给予大致相等的空间。考官会扣 Task Response 分。" },
            { m: "没有明确给出自己的意见", f: "'Discuss both views AND give your opinion'——第二部分同样重要。" },
            { m: "意见仅在结论最后一句话出现", f: "在引言中陈述立场，在正文中发展它。让考官从头到尾知道你怎么想。" },
            { m: "在正文1中嘲讽你不同意的一方", f: "用 'There is no denying that...' 或 'There is considerable merit in...' 开头——以最强形式呈现对方观点。" },
            { m: "结论只是 '双方都有道理'，没有判断", f: "综合不等于骑墙。承认双方的贡献，但给出你自己的加权判断。" },
            { m: "两个正文段互相孤立，没有交叉对比", f: "在正文2中适当参照正文1：'Unlike the pro-zoo argument discussed above, the welfare concerns are...'" },
          ].map((c, i) => (
            <Card key={i} padding="md" className="border-l-4 border-l-red-300"><div className="flex gap-2"><div className="mt-0.5 h-5 w-5 flex-shrink-0 rounded-full bg-red-100 text-red-500 flex items-center justify-center text-xs font-bold">!</div><div><p className="text-sm font-medium text-red-700">{c.m}</p><p className="mt-1 text-xs text-slate-500 text-chinese"><strong>改正：</strong>{c.f}</p></div></div></Card>
          ))}
        </div>
      </section>
      
    </div>
  );
}
