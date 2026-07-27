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

const scoringData = [
  {
    skill: "写作 (Writing)",
    dimensions: [
      {
        name: "Task Response (任务回应)",
        description:
          "评估你是否完整回应了题目要求。高分作文需要明确表达立场、充分展开论点，并用具体的例子和解释来支撑。低分作文往往出现偏题、论证不充分或观点重复的问题。",
        bands: [
          { band: 5, text: "回应题目但可能部分偏题；论点有限且重复；例子不充分或不相关" },
          { band: 6, text: "回应题目要求；有相关论点但展开不够充分；例子和解释不够深入" },
          { band: 7, text: "清晰回应全部题目要求；论点展开充分且有逻辑；例子和解释支撑有力" },
          { band: 8, text: "全面回应题目；论点充分展开且有深度；论证逻辑严密，例子精准有效" },
        ],
      },
      {
        name: "Coherence & Cohesion (连贯与衔接)",
        description:
          "评估你的文章结构是否清晰、段落之间是否流畅衔接、论证是否层层递进。高分文章有清晰的段落结构，使用多样化的衔接手段，而不是简单堆砌 'firstly, secondly, finally'。",
        bands: [
          { band: 5, text: "结构有一定组织但可能不够清晰；衔接手段有限或使用不当" },
          { band: 6, text: "有基本的段落结构；衔接手段较为机械但基本有效" },
          { band: 7, text: "段落结构清晰，每个段落有明确的中心句；衔接手段多样且自然" },
          { band: 8, text: "论证层层递进，段落之间过渡流畅；衔接手段精准且不露痕迹" },
        ],
      },
      {
        name: "Lexical Resource (词汇资源)",
        description:
          "评估你的词汇量、用词的准确性和搭配的自然度。高分不是靠堆砌生僻词，而是使用恰当的词汇、自然的搭配和有效的同义替换。",
        bands: [
          { band: 5, text: "词汇量有限；有明显用词错误；同义替换能力不足" },
          { band: 6, text: "词汇量足够应对题目；有一些不自然的用词；能进行基本的同义替换" },
          { band: 7, text: "词汇使用灵活准确；恰当的搭配和习语；有效的同义替换避免重复" },
          { band: 8, text: "词汇丰富且精准；搭配自然，能用不太常见的词汇表达精确含义" },
        ],
      },
      {
        name: "Grammatical Range & Accuracy (语法范围与准确性)",
        description:
          "评估你的语法结构的多样性和准确度。高分作文需要展示简单句和复杂句的灵活运用，且错误很少。频繁的语法错误会直接拉低分数。",
        bands: [
          { band: 5, text: "以简单句为主；复杂句尝试但不准确；语法错误较多影响理解" },
          { band: 6, text: "能使用一些复杂句；语法错误存在但不严重影响理解" },
          { band: 7, text: "能灵活运用多种句式；多数句子无语法错误；复杂句使用得当" },
          { band: 8, text: "句式结构丰富多变；语法错误极少；复杂句使用精准且自然" },
        ],
      },
    ],
  },
  {
    skill: "口语 (Speaking)",
    dimensions: [
      {
        name: "Fluency & Coherence (流利度与连贯性)",
        description:
          "评估你说话的流畅程度和逻辑连贯性。你的回答是否自然流畅、语速是否适中、是否有过多的犹豫和重复。高分回答能持续展开话题，自我纠正自然。",
        bands: [
          { band: 5, text: "能持续说话但常有明显停顿和重复；连接词使用有限" },
          { band: 6, text: "能较流畅地表达但偶有停顿；能使用基本连接词维持连贯" },
          { band: 7, text: "表达流畅，语速自然；能灵活使用多种连接手段；自我纠正很少" },
          { band: 8, text: "表达非常流畅，语速自然；话题展开充分，逻辑清晰，几乎无停顿" },
        ],
      },
      {
        name: "Lexical Resource (词汇资源)",
        description:
          "评估你的词汇使用范围和准确性。你是否能用恰当的词汇表达复杂概念，是否能使用习语和搭配，是否有能力进行释义。",
        bands: [
          { band: 5, text: "词汇量有限；对不熟悉话题表达困难；常用词汇反复使用" },
          { band: 6, text: "词汇量足够讨论大多数话题；能进行基本释义；有一些用词不当" },
          { band: 7, text: "词汇使用灵活；能使用一些习语和惯用搭配；释义能力强" },
          { band: 8, text: "词汇丰富且精准；习语和搭配使用自然；能精确表达细微含义差别" },
        ],
      },
      {
        name: "Grammatical Range & Accuracy (语法范围与准确性)",
        description:
          "评估你口语中的语法复杂度和准确性。高分回答需要展示多种语法结构的灵活使用，且错误不影响交流。",
        bands: [
          { band: 5, text: "以简单句为主；语法错误较多；复杂句尝试常出错" },
          { band: 6, text: "能使用一些复杂句；语法错误存在但不严重影响交流" },
          { band: 7, text: "能灵活运用多种语法结构；多数句子语法正确；复杂结构使用得当" },
          { band: 8, text: "语法结构多样且准确；复杂结构使用自如；错误极少且不影响交流" },
        ],
      },
      {
        name: "Pronunciation (发音)",
        description:
          "评估你的发音清晰度和语音特征。包括单词发音、重音、语调、节奏和连读。口音不是扣分项——只要能清晰传达意思即可。",
        bands: [
          { band: 5, text: "发音基本可理解；但部分发音错误影响清晰度；语调较为单一" },
          { band: 6, text: "发音较清晰；偶尔的发音错误不影响理解；能使用基本语调变化" },
          { band: 7, text: "发音清晰自然；语调变化丰富；重音和节奏使用得当" },
          { band: 8, text: "发音非常清晰，接近母语者的语音特征；语调、重音和节奏自然准确" },
        ],
      },
    ],
  },
  {
    skill: "听力 (Listening)",
    dimensions: [
      {
        name: "评分方式",
        description:
          "听力考试共40道题，答对题数直接转换为1-9分的分数。没有单独的评分维度，但不同Section的题目类型和难度不同。Section 1-2为日常对话场景，Section 3-4为学术场景。",
        bands: [
          { band: 5, text: "约答对16-17题。能听懂日常对话的主要内容，但学术场景理解有限" },
          { band: 6, text: "约答对23-25题。能听懂较复杂的日常对话和基本学术讨论" },
          { band: 7, text: "约答对30-31题。能听懂学术讲座和复杂讨论，把握细节和态度" },
          { band: 8, text: "约答对35-36题。能完全听懂各类场景，准确理解隐含信息和观点" },
        ],
      },
    ],
  },
  {
    skill: "阅读 (Reading)",
    dimensions: [
      {
        name: "评分方式",
        description:
          "阅读考试共40道题，答对题数直接转换为1-9分。学术类（Academic）和培训类（General Training）的换算略有不同。阅读考察略读、扫读、细节理解和推理判断能力。",
        bands: [
          { band: 5, text: "A类约答对15题。能理解基本文章大意，但细节和推理题正确率低" },
          { band: 6, text: "A类约答对23题。能理解较复杂的文章，把握主要观点和部分细节" },
          { band: 7, text: "A类约答对30题。能深入理解复杂文章，准确识别作者态度和隐含含义" },
          { band: 8, text: "A类约答对35题。能完全理解学术文章，精准把握论证结构和细节信息" },
        ],
      },
    ],
  },
];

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
