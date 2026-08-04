import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, Star, Lightbulb, WarningCircle } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "讨论型 Discussion — Task 2",
  description: "IELTS Task 2 讨论型作文完整指南 — 公正呈现双方、综合观点、范文分析。含官方 Band 8.5 范文。",
};

export default function DiscussionPage() {
  return (
    <div>
      <Link href="/writing/task2" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回 Task 2 概览
      </Link>
      <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">讨论型 Discussion</h1>
      <p className="mt-2 text-sm text-slate-500 text-chinese">
        关键词：&quot;Discuss both views and give your opinion.&quot;
      </p>
      <p className="mt-1 text-sm text-slate-500 text-chinese">
        与观点型的区别：你必须<strong>公平地呈现双方观点</strong>，然后给出自己的意见。不公平处理任何一方都会限制 Task Response 得分。
      </p>

      {/* Sample */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">范文分析 — 经济增长 vs 环境保护</h2>
        <Card padding="lg" className="mt-4">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700 mb-3">
            <Star size={12} weight="fill" /> Band 8.5
          </span>
          <p className="text-sm text-slate-600 text-chinese">
            <strong>题目：</strong>有人认为经济增长是消除贫困的唯一途径，也有人认为经济增长正在破坏环境。讨论双方观点并给出你的意见。
          </p>
          <p className="mt-2 text-sm text-slate-600 text-chinese">
            <strong>论点立场：</strong>经济增长是必要的，但必须重新定义为在地球生态边界内运行的可持续增长。
          </p>
          <div className="mt-4 space-y-3">
            {[
              { part: "正文 1 — 支持增长", content: "展示了经济增长消除贫困的能力——中国和韩国的经济转型在一代人之内将数亿人从绝对贫困中解救出来。增长产生的税收为公共服务提供资金。公平呈现此观点，不带有讽刺或弱化。" },
              { part: "正文 2 — 反对增长", content: "同样公平地呈现环境视角：无节制的扩张与地球边界不相容。资源开采、温室气体积累、生物多样性丧失是增长至上模式的直接后果。GDP衡量经济活动而非真正的人类福祉——耗尽自然资本的国家在表面上经济增长，实际上在让未来变穷。" },
              { part: "结论 — 综合", content: "增长与环境保护的二分法是错误的。问题不在于经济是否应该增长，而在于追求什么样的增长。'绿色增长'——由可再生能源、循环材料和再生农业驱动的经济发展——代表了一条兼顾贫困消除和生态边界的道路。" },
            ].map((s) => (
              <div key={s.part} className="rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{s.part}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 text-chinese">{s.content}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* What makes it Band 8.5 */}
      <section className="mt-8">
        <h2 className="text-xl font-semibold text-slate-900">Band 8.5 的关键特征</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            "两种观点都得到了认真的智力对待——没有一个被讽刺",
            "作者的观点从讨论中自然浮现——不是强行加上的",
            "结论综合而非选择一方——'解决之道不是停止增长，而是在生态边界内重新定义增长'",
            "每个主体段都充实——每种观点都得到了充分的展开",
            "没有'稻草人'论证——每种观点都以最强形式呈现",
          ].map((f, i) => (
            <Card key={i} padding="md" className="flex gap-2">
              <Star size={16} weight="fill" className="text-amber-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-slate-600 text-chinese">{f}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Fair presentation */}
      <section className="mt-12">
        <Card padding="lg" className="border-l-4 border-l-amber-400 bg-amber-50/50">
          <h3 className="text-sm font-semibold text-slate-900">公平呈现的对比</h3>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 text-sm">
            <div>
              <p className="text-red-600 font-medium mb-1">Band 6（不公平）</p>
              <p className="text-slate-600">"Some people wrongly think..."</p>
              <p className="text-slate-600">"This argument makes no sense..."</p>
              <p className="text-slate-600">稻草人论证，轻易驳斥</p>
            </div>
            <div>
              <p className="text-green-600 font-medium mb-1">Band 8+（公平）</p>
              <p className="text-slate-600">"Advocates of this view contend that..."</p>
              <p className="text-slate-600">"However, this view faces the challenge that..."</p>
              <p className="text-slate-600">最强版本，认真对待</p>
            </div>
          </div>
        </Card>
      </section>

      {/* Common mistakes */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { mistake: "用 80% 篇幅写你同意的一方", fix: "对双方给予相等或接近相等的对待" },
            { mistake: "没有明确意见——'双方都有道理'", fix: "必须表明立场，即使是有细微差别的立场" },
            { mistake: "意见只出现在最后一句话", fix: "在引言中陈述意见，在正文中发展意见" },
            { mistake: "把不同意的一方写成'稻草人'", fix: "呈现对方观点最强有力的版本" },
          ].map((m, i) => (
            <Card key={i} padding="md" className="border-l-4 border-l-red-300">
              <div className="flex gap-2">
                <WarningCircle size={16} weight="fill" className="text-red-400 flex-shrink-0 mt-0.5" />
                <div><p className="text-sm font-medium text-red-700">{m.mistake}</p><p className="mt-1 text-xs text-slate-500 text-chinese"><strong>改正：</strong>{m.fix}</p></div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
