import { bandRequirements } from "@/lib/guides";
import type { Metadata } from "next";
import Link from "next/link";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/shared/Card";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { PillBadge } from "@/components/shared/PillBadge";
import { CaretLeft, Star, GraduationCap } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "能力需求 — 提分技巧",
  description: "不同目标分数段需要掌握的雅思核心能力，以及词汇、语法、逻辑和表达方面的具体要求。",
};

export default function RequirementsPage() {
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

          <h1 className="text-3xl font-semibold text-slate-900">能力需求</h1>
          <p className="mt-3 text-base leading-relaxed text-slate-500 text-chinese max-w-[65ch]">
            不同目标分数段对词汇量、语法准确性、逻辑组织和表达能力有不同的要求。以下内容帮助你了解自己当前水平和目标分数之间的能力差距，从而更有针对性地制定学习计划。
          </p>

          <p className="mt-3 text-xs text-slate-400">
            以下内容基于公开的英语能力框架和教学经验总结，非雅思官方发布的具体标准。
          </p>

          {/* Band requirement cards */}
          <div className="mt-12 space-y-10">
            {bandRequirements.map((band, bi) => (
              <ScrollReveal key={band.band} delay={bi * 0.1}>
                <Card padding="lg" className="overflow-hidden">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-3">
                        <PillBadge variant={band.color === "green" ? "good" : band.color === "blue" ? "info" : band.color === "amber" ? "warning" : "critical"}>
                          {band.band}
                        </PillBadge>
                        <span className="text-sm font-medium text-slate-500">
                          {band.tagline}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-slate-500 text-chinese max-w-[55ch]">
                        {band.description}
                      </p>
                    </div>
                  </div>

                  {/* Skill bars */}
                  <div className="grid gap-3 sm:grid-cols-4 mb-8">
                    {band.skills.map((skill) => (
                      <div key={skill.name} className="rounded-lg bg-slate-50 p-3">
                        <ProgressBar
                          label={skill.name}
                          value={skill.score}
                          max={9}
                          size="sm"
                          color={band.color}
                          showValue
                        />
                      </div>
                    ))}
                  </div>

                  {/* Requirements grid */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    {band.requirements.map((req) => (
                      <div
                        key={req.area}
                        className="flex gap-3 rounded-xl border border-slate-100 p-4"
                      >
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                          <req.icon size={20} weight="duotone" />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-slate-800">
                            {req.area}
                          </h4>
                          <p className="mt-1 text-sm leading-relaxed text-slate-500 text-chinese">
                            {req.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Focus area */}
                  <div className="mt-6 rounded-xl bg-blue-50/50 border border-blue-100 p-4">
                    <div className="flex gap-3">
                      <Star
                        size={20}
                        weight="duotone"
                        className="text-blue-500 flex-shrink-0 mt-0.5"
                      />
                      <div>
                        <p className="text-sm font-semibold text-blue-700">
                          该分数段的核心提升方向
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-blue-600 text-chinese">
                          {band.focus}
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>

          {/* Summary */}
          <div className="mt-16 rounded-2xl border border-green-200 bg-green-50/50 p-6">
            <div className="flex gap-3">
              <GraduationCap size={22} weight="duotone" className="text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-green-800">
                  如何利用这些信息？
                </p>
                <ul className="mt-2 space-y-2 text-sm leading-relaxed text-green-700 text-chinese">
                  <li>1. 对照你的当前分数，确认你目前的能力水平</li>
                  <li>2. 查看目标分数的能力需求，找到差距最大的1-2个维度</li>
                  <li>3. 将有限的备考时间优先投入这些差距最大的领域</li>
                  <li>4. 每2-3周重新审视自己的进步，调整训练重点</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
