import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, Star, Lightbulb, WarningCircle } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "正负面型 Positive/Negative — Task 2",
  description: "IELTS Task 2 正负面发展型作文完整指南 — 评估趋势、给出判断。含官方 Band 8.0 范文。",
};

export default function PositiveNegativePage() {
  return (
    <div>
      <Link href="/writing/task2" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回 Task 2 概览
      </Link>
      <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">正负面型 Positive/Negative</h1>
      <p className="mt-2 text-sm text-slate-500 text-chinese">
        关键词：&quot;Is this a positive or negative development?&quot;
      </p>
      <p className="mt-1 text-sm text-slate-500 text-chinese">
        核心：评估一个<strong>趋势或变化</strong>是正面还是负面——不只是描述，而是要做出判断。
      </p>

      {/* Sample */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">范文分析 — 线上购物取代实体店</h2>
        <Card padding="lg" className="mt-4">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700 mb-3">
            <Star size={12} weight="fill" /> Band 8.0
          </span>
          <p className="text-sm text-slate-600 text-chinese">
            <strong>立场：</strong>总体上是积极的发展，但有重大保留。只有通过政策主动管理其负面外部性，才是积极的。
          </p>
          <div className="mt-4 space-y-3">
            {[
              { part: "正面 1 — 消费者利益", content: "消费者可在几秒钟内比较数十家供应商的价格、阅读详细产品评价、随时购买——实体零售无法匹敌的效率。" },
              { part: "正面 2 — 普惠获取", content: "对行动不便者、偏远地区居民、时间紧张的工薪父母——送货上门不仅是一种便利，更是生活质量的真正改善。" },
              { part: "负面 1 — 零售业失业", content: "商店关闭消灭了数百万就业岗位，这些岗位对没有高等教育的工人和弱势地区的居民来说，曾是少数可及的稳定就业途径。" },
              { part: "负面 2 — 城市空心化", content: "商业街和市中心——数个世纪以来社区的商业和社交心脏——因商店关门而被掏空，留下空置店面压低房产价值，阻碍剩余商家依赖的客流量。" },
              { part: "结论 — 有条件的裁决", content: "虽然我认为线上购物的崛起是净正面的——主要是因为其对消费者获取的民主化效应——但这个裁决是有条件的。如果没有干预措施来支持失业工人、振兴市中心并使电商物流绿色化，这一转型的成本可能累积到压倒收益的程度。" },
            ].map((s) => (
              <div key={s.part} className="rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{s.part}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 text-chinese">{s.content}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Key lessons */}
      <div className="mt-12 rounded-2xl border border-blue-200 bg-blue-50/50 p-6">
        <div className="flex gap-3">
          <Lightbulb size={22} weight="duotone" className="text-blue-500 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-semibold text-slate-900">核心要点</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-600 text-chinese">
              <li>1. 'Development'指的是<strong>趋势或变化</strong>——不要评估事物本身，评估<strong>向它的转变</strong></li>
              <li>2. 可以得出'混合'的结论——但必须解释<strong>在哪些方面</strong>是正面，<strong>在哪些方面</strong>是负面</li>
              <li>3. 考虑<strong>多个利益相关者</strong>——对消费者是正面的可能对工人是负面的</li>
              <li>4. <strong>时间跨度</strong>很重要——短期正面可能长期负面，或反之</li>
              <li>5. 最佳作文会考虑<strong>二阶效应</strong>——不仅描述直接明显的影响</li>
              <li>6. 使用评估性语言——'这是一个受欢迎的发展，因为...' 或 '这一趋势令人担忧，因为...'</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Common mistakes */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { mistake: "描述发展而非评估", fix: "你必须判断它是好是坏，而非仅描述" },
            { mistake: "骑墙：'既好又坏'", fix: "可以——但要解释在哪方面、哪个更占主导" },
            { mistake: "评估错误的对象", fix: "'线上购物是...' vs '从实体店向线上购物的转变是...'" },
            { mistake: "没有评估标准", fix: "解释为什么某事是正面/负面的（谁受益、谁受损、什么标准？）" },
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
