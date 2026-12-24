import { strategies } from "@/lib/guides";
import type { Metadata } from "next";
import Link from "next/link";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/shared/Card";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { CaretLeft, Lightbulb } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "答题技巧 — 提分技巧",
  description: "针对雅思听力、阅读、写作、口语四个部分的高效答题方法和常见陷阱。",
};

export default function StrategiesPage() {
  return (
    <MainLayout>
      <section className="pt-24 pb-16 lg:pt-28 lg:pb-24">
        <div className="mx-auto max-w-4xl px-4 lg:px-8">
          <Link
            href="/tips"
            className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-8"
          >
            <CaretLeft size={16} />
            返回提分技巧
          </Link>

          <h1 className="text-3xl font-semibold text-slate-900">答题技巧</h1>
          <p className="mt-3 text-base leading-relaxed text-slate-500 text-chinese max-w-[65ch]">
            针对听说读写四个部分的高效答题策略和常见陷阱。这些技巧基于对考试形式的理解和教学经验总结，帮助你更聪明地备考。
          </p>

          <div className="mt-12 space-y-12">
            {strategies.map((skill, si) => (
              <ScrollReveal key={skill.skill} delay={si * 0.1}>
                <section>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${skill.bgColor} ${skill.color}`}>
                      <skill.icon size={24} weight="duotone" />
                    </div>
                    <h2 className="text-2xl font-semibold text-slate-900">
                      {skill.skill}
                    </h2>
                  </div>

                  <div className="grid gap-6 md:grid-cols-3">
                    {skill.sections.map((section) => (
                      <Card key={section.title} className="h-full">
                        <div className="flex items-center gap-2 mb-4">
                          <section.icon size={20} weight="duotone" className={skill.color} />
                          <h3 className="text-base font-semibold text-slate-800">
                            {section.title}
                          </h3>
                        </div>
                        <ul className="space-y-3">
                          {section.tips.map((tip, j) => (
                            <li key={j} className="flex gap-2.5">
                              <span className={`mt-1.5 block h-1.5 w-1.5 flex-shrink-0 rounded-full ${skill.color.replace('text-', 'bg-')}`} />
                              <span className="text-sm leading-relaxed text-slate-600 text-chinese">
                                {tip}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </Card>
                    ))}
                  </div>
                </section>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-16 rounded-2xl border border-amber-200 bg-amber-50/50 p-6">
            <div className="flex gap-3">
              <Lightbulb size={22} weight="duotone" className="text-amber-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm leading-relaxed text-slate-600 text-chinese">
                <strong className="text-slate-800">最重要的"技巧"：</strong>
                技巧能帮你更有效地发挥现有水平，但不能替代真实的语言能力。最好的备考策略是：理解评分标准 → 针对性训练 → 模考演练 → 复盘改进。技巧是锦上添花，基础是雪中送炭。
              </p>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
