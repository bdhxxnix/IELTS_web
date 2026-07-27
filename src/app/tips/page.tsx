import type { Metadata } from "next";
import Link from "next/link";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/shared/Card";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import {
  Scales,
  Lightbulb,
  Brain,
  ArrowRight,
  BookOpen,
  Pencil,
  Microphone,
  Headphones,
  Eye,
} from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "提分技巧",
  description: "IELTS 评分标准、答题技巧与能力需求 — 帮助你理解考试要求并有针对性地提高成绩。",
};

const mainSections = [
  {
    title: "评分标准",
    description:
      "详细了解雅思听说读写四项的官方评分标准，理解考官在每个分数段关注的具体能力。",
    href: "/tips/scoring",
    icon: Scales,
    color: "bg-blue-500",
    bgColor: "bg-blue-50",
    textColor: "text-blue-600",
  },
  {
    title: "答题技巧",
    description:
      "针对听力、阅读、写作、口语四个部分的高效答题方法和常见陷阱，帮助你在考试中发挥最佳水平。",
    href: "/tips/strategies",
    icon: Lightbulb,
    color: "bg-amber-500",
    bgColor: "bg-amber-50",
    textColor: "text-amber-600",
  },
  {
    title: "能力需求",
    description:
      "不同目标分数段需要掌握的核心能力，以及在词汇、语法、逻辑和表达方面的具体要求。",
    href: "/tips/requirements",
    icon: Brain,
    color: "bg-green-500",
    bgColor: "bg-green-50",
    textColor: "text-green-600",
  },
];

const quickTips = [
  {
    section: "听力",
    icon: Headphones,
    tips: [
      "提前阅读题目，预测可能出现的信息类型",
      "注意信号词和转折词，答案往往在转折后出现",
      "Section 1 和 Section 2 争取全对，这是最容易拿分的部分",
    ],
  },
  {
    section: "阅读",
    icon: BookOpen,
    tips: [
      "先读题再读文章，带着问题去找答案",
      "掌握略读和扫读技巧，不要逐字阅读全文",
      "注意同义替换，题目中的关键词在原文中会被改写",
    ],
  },
  {
    section: "写作",
    icon: Pencil,
    tips: [
      "Task 1 确保覆盖所有关键特征，不要遗漏数据",
      "Task 2 先花5分钟列提纲，确保段落结构清晰",
      "每写完一段检查是否做到了观点-解释-例证的论证链",
    ],
  },
  {
    section: "口语",
    icon: Microphone,
    tips: [
      "Part 2 善用1分钟准备时间，写下关键词而非完整句子",
      "多用具体的个人经历和例子来支撑你的回答",
      "不要害怕自我纠正，自然的修正比错误的表达更好",
    ],
  },
];

export default function TipsPage() {
  return (
    <MainLayout>
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-400/15 to-transparent pt-24 pb-12 lg:pt-28 lg:pb-16">
        <div className="mx-auto max-w-3xl px-4 text-center lg:px-8">
          <p className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium tracking-[0.08em] text-blue-600 uppercase mb-4">
            学习资源
          </p>
          <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900 lg:text-4xl">
            提分技巧
          </h1>
          <p className="mx-auto mt-4 max-w-[60ch] text-base leading-relaxed text-slate-500">
            了解雅思考试的评分逻辑、掌握科学高效的答题方法、明确每个分数段的能力需求。
            这些内容均为公开的考试信息和教学经验总结，不涉及官方版权材料。
          </p>
        </div>
      </section>

      {/* Main sections */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {mainSections.map((section, i) => (
              <ScrollReveal key={section.title} delay={i * 0.1}>
                <Link href={section.href} className="group block">
                  <Card hover padding="lg" className="h-full">
                    <div
                      className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${section.bgColor} ${section.textColor}`}
                    >
                      <section.icon size={28} weight="duotone" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900">
                      {section.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-500 text-chinese">
                      {section.description}
                    </p>
                    <div className="mt-4 flex items-center gap-1 text-sm font-medium text-blue-500 group-hover:gap-2 transition-all">
                      了解更多 <ArrowRight size={16} />
                    </div>
                  </Card>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quick tips by section */}
      <section className="bg-slate-50/50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeader
            headline="各科快速提分要点"
            subtext="以下技巧基于公开的雅思考试信息和教学经验总结，帮助你建立正确的备考方向"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {quickTips.map((group, i) => (
              <ScrollReveal key={group.section} delay={i * 0.1}>
                <Card hover className="h-full">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                      <group.icon size={22} weight="duotone" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {group.section}
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {group.tips.map((tip, j) => (
                      <li key={j} className="flex gap-2.5">
                        <span className="mt-1.5 block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-400" />
                        <span className="text-sm leading-relaxed text-slate-600 text-chinese">
                          {tip}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
