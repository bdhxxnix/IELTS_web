import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { SampleCard } from "@/components/writing/SampleCard";
import { PracticeCTA } from "@/components/writing/PracticeCTA";
import { Lightbulb } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "观点型 Opinion — Task 2",
  description: "IELTS Task 2 观点型作文完整指南 — 官方范文、论证结构、高分表达。含 IDP 官方 Band 8 范文。",
};

export default function OpinionPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">观点型 Opinion</h1>
      <p className="mt-2 text-sm text-slate-500 text-chinese">
        关键词：&quot;To what extent do you agree or disagree?&quot; · &quot;Do you agree or disagree?&quot; · &quot;What is your opinion?&quot;
      </p>

      {/* ===== IDP SAMPLE ===== */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">官方范文 — 未来健康水平 (IDP Band 8)</h2>
        <SampleCard
          band="Band 8"
          bandLevel={8}
          source="IDP IELTS India"
          sourceUrl="https://ieltsidpindia.com/prepare/ielts-academic-writing-task-2"
          prompt="The average standard of people's health is likely to be lower in the future than it is now.

To what extent do you agree or disagree?"
          examinerNote="这篇 Band 8 范文示范了'同意'类观点的标准结构：引言明确'同意'立场 + 正文1/2给出两个主要理由（快节奏生活导致快餐普及、科技和屏幕时间导致久坐） + 正文3驳斥反方观点（有人声称新运动科技改善健康——作者反驳称这些技术让懒惰者更懒） + 结论重申立场。值得注意：即使全文'同意'，范文仍包含了对反方观点的驳斥——这让论证更有说服力。"
        >
          <p>
            <strong>引言：</strong>In recent years, lifestyle habits have changed dramatically due to technological advancements and increasingly busy schedules. I strongly agree with the view that the average standard of health will decline in the future, for several reasons that I will outline below.
          </p>
          <p>
            <strong>正文 1 — 快餐与忙碌的生活方式：</strong>One of the primary reasons for declining health standards is the growing reliance on fast food and processed meals. As people work longer hours and face greater time pressures, they have less opportunity to prepare nutritious meals at home. Fast food is not only convenient but aggressively marketed, making it the default choice for many. The long-term consequences — rising obesity rates, increased incidence of diabetes and heart disease — are already visible and will only intensify.
          </p>
          <p>
            <strong>正文 2 — 科技与久坐生活方式：</strong>Another significant factor is the proliferation of screen-based entertainment and sedentary occupations. Children and adults alike spend increasing hours in front of screens — whether for work, gaming, or social media — at the expense of physical activity. This shift is contributing to a range of health problems, from poor posture and eyesight deterioration to more serious conditions linked to inactivity, such as cardiovascular disease.
          </p>
          <p>
            <strong>正文 3 — 反驳反方：</strong>Some argue that advances in fitness technology — smartwatches, fitness apps, and online workout programs — will counteract these trends. However, while such technologies may motivate those already inclined to exercise, they do little for the majority who lack the time or motivation. Evidence suggests that access to fitness technology does not necessarily translate into improved health outcomes for the broader population.
          </p>
          <p>
            <strong>结论：</strong>In conclusion, while technology brings certain health-related conveniences, the combined effects of poor diet, sedentary behaviour, and insufficient physical activity are likely to drive health standards downward in the coming decades.
          </p>
        </SampleCard>
        <PracticeCTA promptId="opinion-health" />
      </section>

      {/* Three structures */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">三种结构选择</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            { title: "A: 强立场单边", desc: "引言：明确同意/不同意。正文1-2：两个理由+支撑。可选正文3：反驳反方。结论：重申立场。上述 IDP Band 8 范文采用此结构。" },
            { title: "B: 有细微差别的立场", desc: "引言：有保留的立场（'largely agree but with reservations'）。正文1：让步（承认对方观点）。正文2：主要论证。结论：强化细微立场。推荐 Band 8+。" },
            { title: "C: 取决于情境", desc: "引言：立场 = '取决于X因素'。正文1：条件A下，X正确。正文2：条件B下，Y正确。结论：情境相关，但偏向一方。" },
          ].map((s) => (
            <Card key={s.title} padding="md">
              <h3 className="text-sm font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-500 text-chinese">{s.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Expression bank */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">核心表达（来自范文）</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Card padding="md">
            <h3 className="text-xs font-semibold text-blue-600 uppercase mb-2">表明立场</h3>
            <p className="text-sm text-slate-600 font-mono leading-relaxed">
              I strongly agree with the view that... · I firmly believe that... · It is my contention that... · I am largely in agreement with the proposition that...
            </p>
          </Card>
          <Card padding="md">
            <h3 className="text-xs font-semibold text-blue-600 uppercase mb-2">反驳反方</h3>
            <p className="text-sm text-slate-600 font-mono leading-relaxed">
              Some argue that... However, while such [measures] may [help some], they do little for... · Evidence suggests that... does not necessarily translate into...
            </p>
          </Card>
          <Card padding="md">
            <h3 className="text-xs font-semibold text-blue-600 uppercase mb-2">因果与递进</h3>
            <p className="text-sm text-slate-600 font-mono leading-relaxed">
              One of the primary reasons for... is... · Another significant factor is... · The long-term consequences are already visible · is contributing to a range of...
            </p>
          </Card>
        </div>
      </section>

      {/* Cohesion & Linking */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">衔接与过渡词库</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Card padding="md"><h3 className="text-xs font-semibold text-blue-600 uppercase mb-2">递进 / 补充</h3><ul className="space-y-1 text-sm text-slate-600"><li>Furthermore, / Moreover,</li><li>In addition, / Additionally,</li><li>Not only... but also...</li><li>What is more,</li><li>This is compounded by...</li></ul></Card>
          <Card padding="md"><h3 className="text-xs font-semibold text-blue-600 uppercase mb-2">转折 / 让步</h3><ul className="space-y-1 text-sm text-slate-600"><li>However, / Nevertheless,</li><li>That said, / Having said that,</li><li>While it is true that...</li><li>On the other hand,</li><li>Although / Even though / Despite</li></ul></Card>
          <Card padding="md"><h3 className="text-xs font-semibold text-blue-600 uppercase mb-2">因果 / 结论</h3><ul className="space-y-1 text-sm text-slate-600"><li>As a result, / Consequently,</li><li>This has led to... / This means that...</li><li>Therefore, / Hence, / Thus,</li><li>In conclusion, / To conclude,</li><li>On balance, / All things considered,</li></ul></Card>
        </div>
      </section>

      {/* Grammar for Task 2 */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">Task 2 高分语法模式</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { p: "条件句 (Conditionals)", t1: "If governments were to invest more in public health, rates of preventable illness would decline significantly.", t2: "Had stricter regulations been introduced earlier, the environmental damage might have been mitigated." },
            { p: "让步从句 (Concessive Clauses)", t1: "While technology has brought undeniable benefits, its impact on social interaction remains a cause for concern.", t2: "Much as I sympathise with this view, the evidence does not support its conclusions." },
            { p: "强调句 (Cleft Sentences)", t1: "It is the government that bears the primary responsibility for addressing this issue.", t2: "What is often overlooked is the long-term cost of inaction." },
            { p: "模糊限制 (Hedging)", t1: "It could be argued that the benefits of globalisation have not been evenly distributed.", t2: "This would seem to suggest that a different approach is warranted." },
            { p: "名词化 (Nominalisation)", t1: "The implementation of stricter regulations → Stricter regulations were implemented.", t2: "The deterioration of public health is a growing concern. → Public health has deteriorated, which concerns many." },
            { p: "倒装 (Inversion)", t1: "Not only does this policy affect the economy, but it also shapes social behaviour.", t2: "Only by addressing the root causes can we hope to solve this problem." },
          ].map((g, i) => (
            <ScrollReveal key={g.p} delay={i * 0.06}>
              <Card padding="md"><p className="text-sm font-semibold text-slate-900">{g.p}</p><p className="mt-1 text-xs text-blue-600 font-mono leading-relaxed">{g.t1}</p><p className="mt-0.5 text-xs text-blue-400 font-mono leading-relaxed">{g.t2}</p></Card>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">观点型作文常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { m: "完全骑墙：'It depends on the situation' 无明确立场", f: "可以精细化，但必须有立场。'I largely agree, but...' 是有效的。" },
            { m: "论点没有支撑，只说 '我觉得这是对的'", f: "每个论点都要有解释（为什么）+ 例子（例如什么）。PEEL 结构。" },
            { m: "全文只有同意/不同意的断言，无让步", f: "即使完全同意，也应在正文1简扼承认对方观点的合理性再反驳——这让论证更有说服力。" },
            { m: "引言公式化：'In this modern era...'", f: "考官能即识别模板。用具体话题的实质背景句开场。" },
            { m: "结论只重复引言，无新增洞察", f: "结论应加入一个新鲜的观察、建议或对未来趋势的展望。" },
            { m: "使用过于情绪化或绝对化的语言", f: "用 hedging 语言：'This may suggest...' 而非 'This proves...'" },
          ].map((c, i) => (
            <Card key={i} padding="md" className="border-l-4 border-l-red-300"><div className="flex gap-2"><div className="mt-0.5 h-5 w-5 flex-shrink-0 rounded-full bg-red-100 text-red-500 flex items-center justify-center text-xs font-bold">!</div><div><p className="text-sm font-medium text-red-700">{c.m}</p><p className="mt-1 text-xs text-slate-500 text-chinese"><strong>改正：</strong>{c.f}</p></div></div></Card>
          ))}
        </div>
      </section>
      
    </div>
  );
}
