import type { Metadata } from "next";
import Link from "next/link";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/shared/Card";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/shared/Button";
import { PillBadge } from "@/components/shared/PillBadge";
import { listeningCategories, listeningPractices } from "@/lib/listening-data";
import {
  Headphones,
  Pencil,
  CheckSquare,
  SquaresFour,
  MapPin,
  ArrowsLeftRight,
  Clock,
  ArrowRight,
  Lightning,
} from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "听力练习",
  description: "IELTS 听力分类练习 — 填空题、选择题、多选题、地图题、配对题。原创练习题目 + 自动评分。",
};

const iconMap: Record<string, React.ComponentType<any>> = {
  pencil: Pencil,
  "check-square": CheckSquare,
  "squares-four": SquaresFour,
  "map-pin": MapPin,
  "arrows-left-right": ArrowsLeftRight,
};

const difficultyBadge = (d: string) => {
  switch (d) {
    case "easy": return <PillBadge variant="good">基础</PillBadge>;
    case "medium": return <PillBadge variant="warning">进阶</PillBadge>;
    case "hard": return <PillBadge variant="critical">挑战</PillBadge>;
    default: return null;
  }
};

export default function ListeningPage() {
  return (
    <MainLayout>
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-400/15 to-transparent pt-24 pb-12 lg:pt-28 lg:pb-16">
        <div className="mx-auto max-w-3xl px-4 text-center lg:px-8">
          <p className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium tracking-[0.08em] text-blue-600 uppercase mb-4">
            听力训练
          </p>
          <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900 lg:text-4xl">
            雅思听力分类练习
          </h1>
          <p className="mx-auto mt-4 max-w-[60ch] text-base leading-relaxed text-slate-500">
            按题型分类的听力专项训练。每套练习包含原创题目和详细的答案解析。所有题目为本平台原创设计，不涉及官方真题版权。
          </p>
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-400">
            <Lightning size={18} weight="duotone" className="text-amber-500" />
            <span>选择一套练习开始 → 听音频描述 → 答题 → 查看分数与解析</span>
          </div>
        </div>
      </section>

      {/* Category grid */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeader
            headline="按题型分类练习"
            subtext="每种题型考察不同的听力技能。从你最薄弱的题型开始，逐步建立对各种题型的熟练度。"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {listeningCategories.map((cat, i) => {
              const Icon = iconMap[cat.icon];
              const typePractices = listeningPractices.filter((p) => p.type === cat.type);
              return (
                <ScrollReveal key={cat.type} delay={i * 0.08}>
                  <Card hover padding="lg" className="flex h-full flex-col">
                    <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${cat.bgColor} ${cat.textColor}`}>
                      <Icon size={28} weight="duotone" />
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-semibold text-slate-900">{cat.label}</h3>
                      <span className="text-xs text-slate-400">({cat.count}套)</span>
                    </div>
                    <p className="flex-1 text-sm leading-relaxed text-slate-500 text-chinese">
                      {cat.description}
                    </p>
                    <div className="mt-4 space-y-2">
                      {typePractices.map((p) => (
                        <Link
                          key={p.id}
                          href={`/listening/practice/${p.id}`}
                          className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/50 px-4 py-2.5 text-sm transition-colors hover:border-blue-200 hover:bg-blue-50/30 group"
                        >
                          <div className="flex items-center gap-3">
                            <Headphones size={16} weight="duotone" className="text-slate-400 group-hover:text-blue-500" />
                            <span className="font-medium text-slate-700 group-hover:text-blue-600">
                              {p.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            {difficultyBadge(p.difficulty)}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* All practices list */}
      <section className="bg-slate-50/50 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <h2 className="text-center text-2xl font-semibold text-slate-900">
            全部练习
          </h2>

          <div className="mt-10 space-y-3">
            {listeningPractices.map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 0.05}>
                <Link href={`/listening/practice/${p.id}`}>
                  <Card hover className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                        <Headphones size={20} weight="duotone" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-slate-400 font-medium">
                            {p.typeLabel}
                          </span>
                          {difficultyBadge(p.difficulty)}
                        </div>
                        <h3 className="mt-0.5 text-base font-semibold text-slate-900">
                          {p.title}
                        </h3>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-400">
                      <span className="flex items-center gap-1">
                        <Clock size={14} /> {p.estimatedTime}
                      </span>
                      <span className="hidden sm:inline">{p.questions.length} 题</span>
                      <ArrowRight size={16} className="text-slate-300" />
                    </div>
                  </Card>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
