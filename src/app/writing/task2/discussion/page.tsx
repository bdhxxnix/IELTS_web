import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/shared/Card";
import { SampleCard } from "@/components/writing/SampleCard";
import { CaretLeft, Star, Lightbulb } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "讨论型 Discussion — Task 2",
  description: "IELTS Task 2 讨论型作文完整指南 — 官方范文、公正呈现双方、综合观点。含 IDP 官方范文。",
};

export default function DiscussionPage() {
  return (
    <div>
      <Link href="/writing/task2" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回 Task 2 概览
      </Link>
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
    </div>
  );
}
