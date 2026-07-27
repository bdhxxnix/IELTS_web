import { Card } from "@/components/shared/Card";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Target, ListChecks, ChatCircleText, ClockCounterClockwise } from "@phosphor-icons/react/dist/ssr";

const benefits = [
  {
    icon: Target,
    title: "找到真正的卡分原因",
    description:
      "区分语言基础、任务理解、答题方法和表达习惯，避免把所有问题都归结为词汇量不足。",
  },
  {
    icon: ListChecks,
    title: "把评分要求变成具体行动",
    description:
      "不只是告诉你逻辑不够清晰，而是指出哪个段落没有展开、哪个观点缺少解释，以及下一步应该如何修改。",
  },
  {
    icon: ChatCircleText,
    title: "获得针对个人表现的反馈",
    description:
      "诊断和反馈基于你提交的作文或口语回答，而不是只提供所有人都能看到的通用技巧。",
  },
  {
    icon: ClockCounterClockwise,
    title: "把时间用在最关键的问题上",
    description:
      "根据当前水平、目标成绩和考试日期，确定最需要优先改善的2-3项能力。",
  },
];

export function BenefitsSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeader
          headline="高分冲刺阶段，重要的不是做更多题，而是减少重复失分"
          subtext="当基础已经达到5.5-6.5分，泛泛学习带来的提升会越来越有限。你需要的是识别问题、针对训练和持续复盘。"
        />

        {/* 2x2 Bento grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {/* Large card — spans 2 rows */}
          <ScrollReveal className="md:col-span-2 md:row-span-2">
            <Card hover padding="lg" className="h-full bg-gradient-to-br from-blue-50/50 to-white">
              <div className="flex h-full flex-col">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500 text-white">
                  <Target size={24} weight="duotone" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900">
                  {benefits[0].title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate-500 text-chinese max-w-[50ch]">
                  {benefits[0].description}
                </p>
                <div className="mt-auto pt-8">
                  <div className="h-2 w-full rounded-full bg-blue-100">
                    <div className="h-2 w-3/4 rounded-full bg-blue-500" />
                  </div>
                  <p className="mt-2 text-xs text-slate-400">
                    诊断示例：写作 Task Response 评分维度分析
                  </p>
                </div>
              </div>
            </Card>
          </ScrollReveal>

          {/* Two stacked small cards */}
          {benefits.slice(1, 3).map((benefit, i) => (
            <ScrollReveal key={benefit.title} delay={i * 0.1}>
              <Card hover>
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                  <benefit.icon size={20} weight="duotone" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 text-chinese">
                  {benefit.description}
                </p>
              </Card>
            </ScrollReveal>
          ))}

          {/* Bottom-right: small stat card */}
          <ScrollReveal delay={0.2}>
            <Card className="flex h-full flex-col justify-center bg-gradient-to-br from-slate-900 to-slate-800 text-white !border-0">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white/15 text-white">
                <ClockCounterClockwise size={20} weight="duotone" />
              </div>
              <h3 className="text-lg font-semibold text-white">
                {benefits[3].title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 text-chinese">
                {benefits[3].description}
              </p>
            </Card>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
