import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { ServiceHero } from "@/components/services/ServiceHero";
import { Card } from "@/components/shared/Card";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Button } from "@/components/shared/Button";
import { ESSAY_PRICE } from "@/lib/constants";
import { Check, Pencil, ChartBar, ChatCircleText, ArrowRight } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "单篇作文精批",
  description: "教师逐句批注，从论证结构到语法词汇全面反馈。帮助你理解每一处修改的原因。",
};

const features = [
  {
    icon: Pencil,
    title: "逐句批注与修改",
    description:
      "教师会在你的作文上进行逐句批注，标注语法错误、表达问题和改进建议。每一处修改都有具体说明，让你理解为什么要这样改。",
  },
  {
    icon: ChartBar,
    title: "四项评分维度分析",
    description:
      "从Task Response、Coherence & Cohesion、Lexical Resource、Grammatical Range四个维度评分，展示每个维度的具体表现和改善方向。",
  },
  {
    icon: ChatCircleText,
    title: "教师总结与建议",
    description:
      "教师会给出详细的总结，包括整体评价、最需要改善的2-3个方面、下一篇作文的重点训练方向，以及推荐的练习方法。",
  },
  {
    icon: ArrowRight,
    title: "段落重写示范",
    description:
      "对于结构问题较突出的段落，教师会提供重写示范，展示如何建立从观点到例证的完整论证链。",
  },
];

const includedItems = [
  "教师逐句批注",
  "四项能力分析",
  "结构与论证反馈",
  "语法和词汇修改",
  "教师总结",
  "下一篇训练建议",
  "段落重写示范（如适用）",
  "高频错误标注",
];

export default function WritingServicePage() {
  return (
    <MainLayout>
      <ServiceHero
        eyebrow="服务详情"
        title="单篇作文精批"
        subtitle={`¥${ESSAY_PRICE} / 篇`}
        description="好的批改不只是告诉你哪里错了，还要帮助你理解为什么错，以及下一篇应该如何避免。"
        ctaLabel="提交作文"
        ctaHref="/assessment"
      />

      {/* Features section */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {features.map((feature, i) => (
              <ScrollReveal key={feature.title} delay={i * 0.1}>
                <Card hover className="flex gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                    <feature.icon size={24} weight="duotone" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500 text-chinese">
                      {feature.description}
                    </p>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="bg-slate-50/50 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <h2 className="text-center text-2xl font-semibold text-slate-900">
            作文精批包含以下内容
          </h2>
          <Card className="mt-10">
            <div className="grid gap-3 sm:grid-cols-2">
              {includedItems.map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <Check
                    size={18}
                    weight="bold"
                    className="flex-shrink-0 text-green-500"
                  />
                  <span className="text-sm text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </Card>

          <div className="mt-10 text-center">
            <Button variant="cta" size="lg" href="/assessment">
              提交你的第一篇作文
            </Button>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
