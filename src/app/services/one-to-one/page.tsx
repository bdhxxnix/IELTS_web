import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { ServiceHero } from "@/components/services/ServiceHero";
import { Card } from "@/components/shared/Card";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Button } from "@/components/shared/Button";
import { ONE_TO_ONE_PRICE } from "@/lib/constants";
import { Check, User, CalendarCheck, ChartLine, ChatCircleText } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "一对一冲刺课程",
  description: "基于你的目标分数和备考时间，制定个性化的一对一冲刺计划。",
};

const features = [
  {
    icon: User,
    title: "入学诊断",
    description:
      "开课前完成全面的水平诊断，包括写作和口语样本分析，确定当前能力水平和最需要改善的方面。",
  },
  {
    icon: CalendarCheck,
    title: "个性化备考计划",
    description:
      "根据你的目标分数、剩余备考时间、每周可用时间和当前弱点，制定详细的每周训练计划。",
  },
  {
    icon: ChartLine,
    title: "一对一教学",
    description:
      "教师根据你的进度和反馈动态调整教学内容，确保每一节课都解决具体问题，而不是泛泛而谈。",
  },
  {
    icon: ChatCircleText,
    title: "持续写作与口语反馈",
    description:
      "课程期间持续提交作文和口语录音，教师提供定期反馈，帮助你追踪进步并及时调整训练方向。",
  },
];

const includedItems = [
  "入学诊断与水平分析",
  "个性化备考计划制定",
  "每周一对一教学（时长按套餐确定）",
  "课后训练任务与检查",
  "写作或口语定期反馈",
  "阶段复盘与进度调整",
  "高频错误追踪",
  "学习报告导出",
];

export default function OneToOneServicePage() {
  return (
    <MainLayout>
      <ServiceHero
        eyebrow="服务详情"
        title="一对一冲刺课程"
        subtitle={`¥${ONE_TO_ONE_PRICE}`}
        description="针对已有雅思基础、希望在4-12周内通过系统指导集中突破瓶颈的考生。从诊断到训练到复盘，每一步都有教师指导。"
        ctaLabel="预约课程咨询"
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
            一对一课程包含以下内容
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
              预约课程咨询
            </Button>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
