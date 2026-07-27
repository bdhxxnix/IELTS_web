import type { Metadata } from "next";
import Link from "next/link";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/shared/Card";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { PillBadge } from "@/components/shared/PillBadge";
import { CaretLeft, Star, GraduationCap, Globe, Brain, ChatCircleText, Pencil } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "能力需求 — 提分技巧",
  description: "不同目标分数段需要掌握的雅思核心能力，以及词汇、语法、逻辑和表达方面的具体要求。",
};

const bandRequirements = [
  {
    band: "Band 5.0-5.5",
    tagline: "基础运用者",
    description: "能够在熟悉场景中进行基本交流，但表达有限且常有错误。",
    color: "amber" as const,
    skills: [
      { name: "Listening", score: 5.0 },
      { name: "Reading", score: 5.0 },
      { name: "Writing", score: 5.5 },
      { name: "Speaking", score: 5.0 },
    ],
    requirements: [
      {
        area: "词汇",
        icon: Globe,
        detail: "掌握2000-3000常用词汇；能应对日常生活话题；学术词汇量有限",
      },
      {
        area: "语法",
        icon: Pencil,
        detail: "以简单句为主；尝试使用复合句但错误较多；时态使用不稳定",
      },
      {
        area: "逻辑与结构",
        icon: Brain,
        detail: "能表达基本观点但缺乏展开；段落结构不清晰；衔接手段有限",
      },
      {
        area: "表达与交流",
        icon: ChatCircleText,
        detail: "能进行基本日常对话；对不熟悉话题表达困难；流利度受词汇和语法限制",
      },
    ],
    focus: "重点提升基础词汇量，练习基本句型的准确使用，建立段落写作的基本概念。",
  },
  {
    band: "Band 6.0-6.5",
    tagline: "合格运用者",
    description: "能够有效使用英语进行交流，虽然在某些复杂场景中存在不准确和不恰当的用法。",
    color: "blue" as const,
    skills: [
      { name: "Listening", score: 6.0 },
      { name: "Reading", score: 6.0 },
      { name: "Writing", score: 6.0 },
      { name: "Speaking", score: 6.0 },
    ],
    requirements: [
      {
        area: "词汇",
        icon: Globe,
        detail: "掌握4000-5000词汇；能讨论大多数常见话题；有一定的同义替换能力",
      },
      {
        area: "语法",
        icon: Pencil,
        detail: "能正确使用多种基本句型；尝试使用复杂句但偶有错误；时态使用基本正确",
      },
      {
        area: "逻辑与结构",
        icon: Brain,
        detail: "能组织基本清晰的段落结构；使用基础衔接词（firstly, however, for example）；论证展开不够深入",
      },
      {
        area: "表达与交流",
        icon: ChatCircleText,
        detail: "能较流畅地讨论熟悉话题；对不熟悉话题能进行基本交流但表达不够精准；能进行基本释义",
      },
    ],
    focus: "提升复杂句使用准确率，丰富衔接手段，加强观点展开和例证能力。",
  },
  {
    band: "Band 7.0-7.5",
    tagline: "良好运用者",
    description: "能够流利、准确、灵活地使用英语，理解复杂语境并有逻辑地展开论证。",
    color: "green" as const,
    skills: [
      { name: "Listening", score: 7.0 },
      { name: "Reading", score: 7.0 },
      { name: "Writing", score: 7.0 },
      { name: "Speaking", score: 7.0 },
    ],
    requirements: [
      {
        area: "词汇",
        icon: Globe,
        detail: "掌握6000-8000词汇；能使用不太常见的词汇和习语；搭配使用自然；同义替换灵活",
      },
      {
        area: "语法",
        icon: Pencil,
        detail: "能灵活使用多种复杂句式；语法错误较少且不影响交流；能根据语境选择合适的语法结构",
      },
      {
        area: "逻辑与结构",
        icon: Brain,
        detail: "段落结构清晰，每段有明确的中心句；衔接手段多样且自然；论证逻辑严密，例证精准有效",
      },
      {
        area: "表达与交流",
        icon: ChatCircleText,
        detail: "能流畅深入地讨论各类话题；能精准表达细微含义和抽象概念；语速自然，几乎没有不自然的停顿",
      },
    ],
    focus: "提升用词精准度和搭配自然度，练习复杂论证结构，减少高频语法微错误。",
  },
  {
    band: "Band 8.0+",
    tagline: "非常良好/专家运用者",
    description: "能够自如、精准地使用英语，几乎在所有场景中都能进行有效且有深度的交流。",
    color: "blue" as const,
    skills: [
      { name: "Listening", score: 8.0 },
      { name: "Reading", score: 8.0 },
      { name: "Writing", score: 8.0 },
      { name: "Speaking", score: 8.0 },
    ],
    requirements: [
      {
        area: "词汇",
        icon: Globe,
        detail: "掌握8000+词汇；能精准使用学术和抽象词汇；搭配和习语使用自如；几乎无限的释义能力",
      },
      {
        area: "语法",
        icon: Pencil,
        detail: "语法使用精准，错误极少；能根据需要灵活选用各种句式结构；复杂语法使用恰到好处",
      },
      {
        area: "逻辑与结构",
        icon: Brain,
        detail: "论证层层递进，段落之间过渡流畅；衔接手段精准且不露痕迹；能处理复杂的多层论证",
      },
      {
        area: "表达与交流",
        icon: ChatCircleText,
        detail: "表达流畅自然，接近母语水平；能精准传达细微的语义差别和隐含含义；在各种话题上都能自如展开深入讨论",
      },
    ],
    focus: "减少所有类型的微错误，提升论述的深度和精确度，在考试环境下保持稳定输出。",
  },
];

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
