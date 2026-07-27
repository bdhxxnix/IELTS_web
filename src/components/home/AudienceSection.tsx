import Link from "next/link";
import { Card } from "@/components/shared/Card";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeader } from "@/components/shared/SectionHeader";

const audiences = [
  {
    title: "目标6.5分的申请者",
    description:
      "已经掌握基本题型，但写作或口语成绩不稳定，需要找到影响总分的关键短板。",
  },
  {
    title: "长期卡在6分的考生",
    description:
      "做过大量练习，却始终不知道问题究竟出在语言、结构还是答题方式。",
  },
  {
    title: "冲刺7分及以上的考生",
    description:
      "基础较好，希望进一步改善论证质量、表达准确性和回答深度。",
  },
  {
    title: "考试临近的冲刺考生",
    description:
      "距离考试只有4-8周，需要快速识别最有价值的改进方向。",
  },
];

export function AudienceSection() {
  return (
    <section className="bg-slate-50/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeader
          headline="适合已经开始备考，但需要突破瓶颈的你"
          subtext="平台主要服务当前约5.5-6.5分、目标6.5-7.5分的学生。以下场景如果与你相似，免费诊断可以帮助你找到下一步方向。"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((audience, i) => (
            <ScrollReveal key={audience.title} delay={i * 0.1}>
              <Card hover className="flex h-full flex-col">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                  <span className="font-mono text-sm font-bold text-blue-600">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {audience.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500 text-chinese">
                  {audience.description}
                </p>
                <Link
                  href="/assessment"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-500 transition-colors hover:text-blue-600"
                >
                  查看适合我的方案 →
                </Link>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
