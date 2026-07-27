import type { Metadata } from "next";
import Link from "next/link";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/shared/Card";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { CaretLeft, Headphones, BookOpen, Pencil, Microphone, Lightbulb, Warning, Target } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "答题技巧 — 提分技巧",
  description: "针对雅思听力、阅读、写作、口语四个部分的高效答题方法和常见陷阱。",
};

const strategies = [
  {
    skill: "听力 (Listening)",
    icon: Headphones,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    sections: [
      {
        title: "考前准备",
        icon: Target,
        tips: [
          "熟悉所有题型：填空、选择、配对、地图/流程图标注等",
          "练习听写数字、日期、人名、地名和拼写 — 这些是Section 1最常见的考点",
          "听英文播客和新闻，习惯不同口音（英音、澳音、美音、新西兰音）",
        ],
      },
      {
        title: "考场策略",
        icon: Lightbulb,
        tips: [
          "利用每个Section开始前的读题时间，圈出关键词并预测答案类型（数字/名词/动词/形容词）",
          "听的过程中注意信号词：but, however, actually, in fact 后通常是正确答案",
          "如果错过一题，立刻放弃并跟上录音节奏 — 不要因为一题错过整个Section",
          "Section 4 的题目通常按原文顺序排列，可按顺序定位",
        ],
      },
      {
        title: "常见陷阱",
        icon: Warning,
        tips: [
          "说话者先提到一个信息，然后自我纠正 — 第二个版本是答案",
          "多个选项中的关键词都出现在录音中，但只有一个完全符合题目要求",
          "拼写错误直接扣分 — 简单词拼错和不认识复杂词丢同样的分",
        ],
      },
    ],
  },
  {
    skill: "阅读 (Reading)",
    icon: BookOpen,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    sections: [
      {
        title: "时间管理",
        icon: Target,
        tips: [
          "每篇文章分配20分钟，严格计时。不要在某一题上停留超过2分钟",
          "用5-8分钟粗略通读文章（略读），了解大意和结构",
          "用12-15分钟做题并精读定位句",
          "留2-3分钟检查拼写和转移答案",
        ],
      },
      {
        title: "题型策略",
        icon: Lightbulb,
        tips: [
          "Heading匹配题：先读所有heading选项，再读段落首尾句，找同义替换",
          "判断题（T/F/NG）：False = 文章中有明确相反信息；Not Given = 文章中没有相关信息",
          "填空/简答题：注意字数限制，答案必须与原文一致（包括单复数），不需要改写",
          "段落信息匹配题：看题目找段落，用关键词定位，注意同义替换",
        ],
      },
      {
        title: "常见陷阱",
        icon: Warning,
        tips: [
          "同义替换是关键 — 正确选项中几乎不会出现和原文完全相同的词语",
          "绝对词汇要警惕：文章说'may', 选项说'must'→ 通常是错的",
          "NG题最容易错：不要因为觉得'合理'就判True，必须有明确的原文依据",
          "段落信息匹配题，一个段落可能对应多个问题（通常题目会标明）",
        ],
      },
    ],
  },
  {
    skill: "写作 (Writing)",
    icon: Pencil,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    sections: [
      {
        title: "Task 1 (图表作文)",
        icon: Target,
        tips: [
          "用3-5分钟审题：确定图表类型、时间范围、关键特征和比较对象",
          "开头段改写题目（不要照抄），概述段总结2-3个最重要的趋势或特征",
          "主体段选择最有代表性的数据进行描述和比较，不要罗列全部数据",
          "使用多样的趋势描述词汇：increase, rise, grow, surge / decrease, fall, drop, decline",
        ],
      },
      {
        title: "Task 2 (议论文)",
        icon: Lightbulb,
        tips: [
          "前5分钟列提纲：确定观点、2-3个分论点、每个分论点的例证",
          "开头段：改写题目 + 明确表述自己的立场",
          "每个主体段遵循PEEL结构：Point (观点) → Explain (解释) → Example (例证) → Link (回应观点)",
          "结尾段总结观点，不要引入新论点",
        ],
      },
      {
        title: "两篇作文时间分配",
        icon: Warning,
        tips: [
          "Task 2 占比更重（2/3），建议先写 — 分配约40分钟",
          "Task 1 占比1/3，分配约20分钟",
          "Task 2 建议250词以上，Task 1 建议150词以上 — 低于字数要求会扣分",
          "留3-5分钟检查语法和拼写错误",
        ],
      },
    ],
  },
  {
    skill: "口语 (Speaking)",
    icon: Microphone,
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    sections: [
      {
        title: "Part 1 (日常对话, 4-5分钟)",
        icon: Target,
        tips: [
          "回答2-3句话即可，不需要长篇大论",
          "用自然的语气，不要背诵预制的答案（考官能听出来）",
          "给出具体信息：不要说「I like music」，要说「I enjoy indie folk, especially artists like Bon Iver」",
        ],
      },
      {
        title: "Part 2 (个人陈述, 3-4分钟)",
        icon: Lightbulb,
        tips: [
          "1分钟准备时间：写5-8个关键词，不要写完整句子",
          "按话题卡上的提示点组织内容，确保覆盖所有问题",
          "说到考官打断你为止是正常的 — 说明你展开了足够的内容",
          "结束时用一句总结性的句子自然收尾",
        ],
      },
      {
        title: "Part 3 (深入讨论, 4-5分钟)",
        icon: Warning,
        tips: [
          "展示批判性思维：给出观点 + 解释原因 + 举例说明 + 讨论反方观点",
          "不要害怕说'I'm not sure, but I think…' — 自然的犹豫比编造的答案好",
          "使用抽象的和假设性的语言来展示语言能力：'If the government were to…, it might…'",
          "可以说'The way I see it…', 'From my perspective…' 来自然地引导观点",
        ],
      },
    ],
  },
];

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
