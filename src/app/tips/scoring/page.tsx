import { scoringData } from "@/lib/guides";
import type { Metadata } from "next";
import Link from "next/link";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/shared/Card";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { PillBadge } from "@/components/shared/PillBadge";
import { CaretLeft } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "评分标准 — 提分技巧",
  description: "详细了解雅思听说读写四项的官方评分标准，理解考官在每个分数段关注的具体能力。",
};

export default function ScoringPage() {
  return (
    <MainLayout>
      <section className="pt-24 pb-16 lg:pt-28 lg:pb-24">
        <div className="mx-auto max-w-4xl px-4 lg:px-8">
          {/* Back link */}
          <Link
            href="/tips"
            className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-8"
          >
            <CaretLeft size={16} />
            返回提分技巧
          </Link>

          <h1 className="text-3xl font-semibold text-slate-900">雅思评分标准</h1>
          <p className="mt-3 text-base leading-relaxed text-slate-500 text-chinese max-w-[65ch]">
            了解每项能力的评分标准是提分的第一步。以下内容基于雅思官方公开的评分标准（Band Descriptors）整理，帮助你理解考官在每个分数段关注的具体能力。
            实际评分以雅思官方为准。
          </p>

          <p className="mt-3 text-xs text-slate-400">
            注意：以下分数段描述为简化总结，仅供参考。完整的评分标准请查阅雅思官方网站。
          </p>

          {/* Scoring sections */}
          <div className="mt-12 space-y-16">
            {scoringData.map((section, si) => (
              <ScrollReveal key={section.skill} delay={si * 0.08}>
                <section>
                  <h2 className="text-2xl font-semibold text-slate-900">
                    {section.skill}
                  </h2>

                  <div className="mt-6 space-y-8">
                    {section.dimensions.map((dim) => (
                      <Card key={dim.name} padding="lg">
                        <h3 className="text-lg font-semibold text-slate-800">
                          {dim.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-500 text-chinese">
                          {dim.description}
                        </p>

                        {/* Band descriptions */}
                        <div className="mt-5 grid gap-3 sm:grid-cols-2">
                          {dim.bands.map((b) => (
                            <div
                              key={b.band}
                              className="rounded-xl border border-slate-100 bg-slate-50/50 p-4"
                            >
                              <div className="flex items-center gap-2 mb-2">
                                <PillBadge
                                  variant={
                                    b.band >= 7
                                      ? "good"
                                      : b.band >= 6
                                        ? "warning"
                                        : "critical"
                                  }
                                >
                                  Band {b.band}
                                </PillBadge>
                              </div>
                              <p className="text-sm leading-relaxed text-slate-600 text-chinese">
                                {b.text}
                              </p>
                            </div>
                          ))}
                        </div>
                      </Card>
                    ))}
                  </div>
                </section>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-16 rounded-2xl border border-blue-200 bg-blue-50/50 p-6">
            <p className="text-sm leading-relaxed text-slate-600 text-chinese">
              <strong className="text-slate-800">关键理解：</strong>
              雅思评分不是简单的"对几个给几分"。写作和口语的每项维度独立评分后综合计算，听力和阅读按答对题数换算。理解评分标准可以帮助你更有针对性地准备，避免在无关紧要的方面浪费精力。
            </p>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
