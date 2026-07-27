import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { ServiceHero } from "@/components/services/ServiceHero";
import { Card } from "@/components/shared/Card";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Button } from "@/components/shared/Button";
import { SPEAKING_PRICE } from "@/lib/constants";
import { Check, Microphone, ChatCircleText, Clock, Target } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "口语模拟考试",
  description: "真人模拟口语考试，获得详细的回答表现分析和个性化训练建议。",
};

const features = [
  {
    icon: Microphone,
    title: "真人模拟考试",
    description:
      "由经验丰富的教师按照真实雅思口语考试流程进行一对一模拟，涵盖Part 1、Part 2和Part 3的全部环节。",
  },
  {
    icon: ChatCircleText,
    title: "回答表现分析",
    description:
      "教师会从流利度、词汇使用、语法准确性和发音等方面分析你的整体表现，指出每次回答的具体优缺点。",
  },
  {
    icon: Target,
    title: "个性化训练方向",
    description:
      "基于模考中暴露的问题，教师会给出接下来2-4周的具体训练建议，包括需要重点练习的话题类型和表达技巧。",
  },
  {
    icon: Clock,
    title: "灵活预约",
    description:
      "通过在线会议完成模考，时间和地点灵活。考试时长约15-20分钟，反馈时间约10-15分钟。",
  },
];

const includedItems = [
  "完整口语模拟考试（三部分）",
  "流利度与连贯性评估",
  "词汇使用分析",
  "语法准确性检查",
  "发音与语调反馈",
  "逐题回答点评",
  "教师书面反馈报告",
  "个性化训练建议",
];

export default function SpeakingServicePage() {
  return (
    <MainLayout>
      <ServiceHero
        eyebrow="服务详情"
        title="口语模拟考试"
        subtitle={`¥${SPEAKING_PRICE} / 次`}
        description="通过一对一口语模考，了解你的真实口语水平，获得针对个人表现的详细分析和改进建议。"
        ctaLabel="预约口语模考"
        ctaHref="/assessment"
      />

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

      <section className="bg-slate-50/50 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <h2 className="text-center text-2xl font-semibold text-slate-900">
            口语模考包含以下内容
          </h2>
          <Card className="mt-10">
            <div className="grid gap-3 sm:grid-cols-2">
              {includedItems.map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <Check size={18} weight="bold" className="flex-shrink-0 text-green-500" />
                  <span className="text-sm text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </Card>
          <div className="mt-10 text-center">
            <Button variant="cta" size="lg" href="/assessment">
              预约口语模考
            </Button>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
