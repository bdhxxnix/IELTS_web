import type { AssessmentData, DiagnosticResult, ServicePricing, Testimonial, FAQItem } from "@/lib/types";
import { ESSAY_PRICE, SPEAKING_PRICE, ONE_TO_ONE_PRICE, RETURN_TIME } from "@/lib/constants";

// ============================================
// MOCK DATA — Replace with real API calls
// ============================================

/**
 * Generate a deterministic mock diagnostic result from assessment answers.
 * The output feels personalized but is repeatable for the same input.
 */
export function generateDiagnosticResult(data: AssessmentData): DiagnosticResult {
  const currentLevel = data.currentScore ?? 6.0;
  const targetScore = data.targetScore ?? 7.0;
  const scoreGap = targetScore - currentLevel;

  // Determine days until exam
  const examDate = data.examDate ? new Date(data.examDate) : new Date(Date.now() + 42 * 86400000);
  const daysUntilExam = Math.max(
    1,
    Math.round((examDate.getTime() - Date.now()) / 86400000),
  );

  // Determine the weakest skill from step 2
  const scores = {
    listening: data.listeningScore === "not_taken" || data.listeningScore === null ? 6.0 : data.listeningScore,
    reading: data.readingScore === "not_taken" || data.readingScore === null ? 6.0 : data.readingScore,
    writing: data.writingScore === "not_taken" || data.writingScore === null ? 5.5 : data.writingScore,
    speaking: data.speakingScore === "not_taken" || data.speakingScore === null ? 5.5 : data.speakingScore,
  };

  // Pick bottleneck based on lowest score and diagnostic type
  const isWritingFocused = data.diagnosticType === "writing" || (scores.writing <= scores.speaking);
  const isSpeakingFocused = data.diagnosticType === "speaking" || (scores.speaking < scores.writing);

  const mainBottleneck = isWritingFocused
    ? {
        type: "critical" as const,
        title: "Task Response — 论证展开不足",
        description:
          "你的作文在回应题目要求方面存在不足，主体段落中的观点缺少充分的解释和例证支持。这是影响写作分数的最主要因素。",
      }
    : {
        type: "critical" as const,
        title: "回答展开 — 表达深度不足",
        description:
          "口语回答在Part 2和Part 3中展开不够充分，回答时长偏短，缺少具体的例子和个人经历的支撑。",
      };

  const secondaryBottleneck = isWritingFocused
    ? {
        type: "warning" as const,
        title: "复杂句准确性不稳定",
        description:
          "作文中使用的复杂句式时而准确时而出错，尤其是在从句套嵌和时态一致性方面需要加强。",
      }
    : {
        type: "warning" as const,
        title: "连接词使用重复",
        description:
          "口语中习惯性使用「and」「but」「so」等简单连接词，缺少多样化的逻辑衔接手段。",
      };

  const recurringProblem = {
    type: "warning" as const,
    title: "观点与例证之间缺少逻辑连接",
    description:
      "你的回答中经常直接给出例子，但没有解释例子与观点之间的逻辑关系，导致论证链不完整。",
  };

  const mostUrgentPriority = isWritingFocused
    ? "建立主体段落的完整论证链：观点 → 解释 → 例证 → 回应观点"
    : "扩展Part 2和Part 3的回答结构，确保每个回答包含具体例子和个人经历";

  const priorityPlan = [
    {
      rank: 1,
      title: isWritingFocused ? "每周完成2篇Task 2作文" : "每天练习1组Part 2话题",
      description: isWritingFocused
        ? "重点练习论证展开，每篇作文标注观点-解释-例证的结构"
        : "自录答题，检查回答时长是否达标，话题覆盖是否充分",
    },
    {
      rank: 2,
      title: "建立语法自查清单",
      description:
        "根据教师反馈整理自己的高频语法错误类型，每次写作或口语练习后逐项自查。",
    },
    {
      rank: 3,
      title: "每周一次模拟复盘",
      description:
        "选择一篇作文或一组口语回答，对照评分标准自我打分，记录改进点和下次目标。",
    },
  ];

  const recommendedWeeklyWorkload =
    data.weeklyHours === "gt20"
      ? "每周12-15小时（高强度冲刺）"
      : data.weeklyHours === "10to20"
        ? "每周10-12小时（标准冲刺）"
        : "每周6-8小时（有限时间聚焦训练）";

  const serviceRecommendations = [
    {
      title: "单篇作文精批",
      description:
        "根据你的诊断结果，现阶段最值得优先处理的是写作论证展开和复杂句准确性。一次深度精批可以帮你具体了解哪些段落需要如何修改。",
      ctaLabel: "购买作文精批",
      ctaHref: "/services/writing",
    },
    {
      title: "一对一冲刺课程",
      description:
        `距离考试还有${daysUntilExam}天，如果你希望在有限时间内获得系统性的指导，一对一课程可以帮你制定每周训练计划并持续追踪进展。`,
      ctaLabel: "咨询一对一课程",
      ctaHref: "/services/one-to-one",
    },
  ];

  // Only add speaking recommendation if relevant
  if (isSpeakingFocused || data.diagnosticType === "speaking") {
    serviceRecommendations.unshift({
      title: "口语模拟考试",
      description:
        "你的口语回答在展开深度和表达多样性方面有提升空间。一次完整的口语模考加教师反馈可以帮你明确需要改善的具体方面。",
      ctaLabel: "预约口语模考",
      ctaHref: "/services/speaking",
    });
  }

  const skillProfile = [
    { name: "Listening", score: scores.listening as number, maxScore: 9 },
    { name: "Reading", score: scores.reading as number, maxScore: 9 },
    { name: "Writing", score: scores.writing as number, maxScore: 9 },
    { name: "Speaking", score: scores.speaking as number, maxScore: 9 },
  ];

  return {
    currentLevel,
    targetScore,
    scoreGap,
    daysUntilExam,
    weeklyHours: data.weeklyHours ?? "5to10",
    skillProfile,
    mainBottleneck,
    secondaryBottleneck,
    recurringProblem,
    mostUrgentPriority,
    priorityPlan,
    recommendedWeeklyWorkload,
    serviceRecommendations,
    disclaimer: "本报告为自动生成的初步诊断示例，不代表IELTS官方评分结果。所有分析基于你提供的信息，仅供学习参考。",
  };
}

// ============================================
// Service pricing (editable via constants.ts)
// ============================================

export const mockServices: ServicePricing[] = [
  {
    name: "免费冲刺诊断",
    price: "¥0",
    features: [
      { text: "学习背景分析", included: true },
      { text: "写作或口语初步诊断", included: true },
      { text: "主要瓶颈识别", included: true },
      { text: "三项优先建议", included: true },
      { text: "推荐备考方案", included: true },
    ],
    ctaLabel: "免费开始诊断",
    ctaHref: "/assessment",
    isFree: true,
  },
  {
    name: "单篇作文精批",
    price: `¥${ESSAY_PRICE}`,
    period: "/篇",
    features: [
      { text: "教师逐句批注", included: true },
      { text: "四项能力分析", included: true },
      { text: "结构与论证反馈", included: true },
      { text: "语法和词汇修改", included: true },
      { text: "教师总结", included: true },
      { text: "下一篇训练建议", included: true },
    ],
    ctaLabel: "提交作文",
    ctaHref: "/services/writing",
  },
  {
    name: "口语模拟考试",
    price: `¥${SPEAKING_PRICE}`,
    period: "/次",
    features: [
      { text: "真人模拟口语考试", included: true },
      { text: "回答表现分析", included: true },
      { text: "教师反馈", included: true },
      { text: "表达优化建议", included: true },
      { text: "个性化训练方向", included: true },
    ],
    ctaLabel: "预约口语模考",
    ctaHref: "/services/speaking",
  },
  {
    name: "一对一冲刺课程",
    price: `¥${ONE_TO_ONE_PRICE}`,
    features: [
      { text: "入学诊断", included: true },
      { text: "个性化备考计划", included: true },
      { text: "一对一教学", included: true },
      { text: "课后训练任务", included: true },
      { text: "写作或口语反馈", included: true },
      { text: "阶段复盘", included: true },
    ],
    ctaLabel: "预约课程咨询",
    ctaHref: "/services/one-to-one",
  },
];

// ============================================
// Testimonials (all placeholders)
// ============================================

export const mockTestimonials: Testimonial[] = [
  {
    id: "placeholder-1",
    nickname: "[学生昵称 A]",
    startScore: 6.0,
    targetScore: 7.0,
    finalScore: null,
    duration: "8周",
    service: "作文精批",
    quote:
      "以前收到的反馈通常只是「论证不充分」，但我不知道具体应该怎么改。老师把主体段拆开以后，我才发现自己的例子和观点之间没有真正建立联系。",
    isPlaceholder: true,
  },
  {
    id: "placeholder-2",
    nickname: "[学生昵称 B]",
    startScore: 5.5,
    targetScore: 6.5,
    finalScore: null,
    duration: "6周",
    service: "口语模考",
    quote:
      "口语模考后老师给出了非常具体的反馈，包括我习惯性重复的连接词和几个高频语法错误。有目的地练了两周，明显感觉回答更流畅了。",
    isPlaceholder: true,
  },
  {
    id: "placeholder-3",
    nickname: "[学生昵称 C]",
    startScore: 6.5,
    targetScore: 7.5,
    finalScore: null,
    duration: "12周",
    service: "一对一课程",
    quote:
      "最有用的是老师帮我制定了每周的具体任务，不是泛泛的「多写多练」，而是每周重点解决一个问题，12周下来能清楚看到自己的变化。",
    isPlaceholder: true,
  },
];

// ============================================
// FAQ
// ============================================

export const mockFAQ: FAQItem[] = [
  {
    id: "q1",
    question: "免费诊断包括哪些内容？",
    answer:
      "免费诊断会结合你的当前成绩、目标分数、考试日期和写作或口语样本，识别主要卡分问题，并提供初步的优先训练建议。",
  },
  {
    id: "q2",
    question: "自动诊断和教师精批有什么区别？",
    answer:
      "自动诊断适合快速发现可能存在的问题；教师精批会进一步结合文章内容、论证逻辑和表达方式，提供更具体的修改说明和训练建议。",
  },
  {
    id: "q3",
    question: "作文精批需要多长时间？",
    answer: `具体返回时间将在服务页面和下单前明确显示。正式上线前使用${RETURN_TIME}作为占位符。`,
  },
  {
    id: "q4",
    question: "口语模考如何进行？",
    answer:
      "学生预约时间后，通过在线会议完成模拟考试。教师会根据回答表现提供反馈和后续训练建议。",
  },
  {
    id: "q5",
    question: "一对一课程适合什么水平？",
    answer:
      "主要适合当前约5.5-6.5分、目标6.5-7.5分，并希望在4-12周内集中改善写作、口语或整体备考方法的学生。",
  },
  {
    id: "q6",
    question: "距离考试只有一个月还来得及吗？",
    answer:
      "一个月通常难以全面改变所有能力，但可以通过诊断确定优先级，减少重复错误，并集中改善最有可能影响成绩的问题。",
  },
  {
    id: "q7",
    question: "是否保证达到目标成绩？",
    answer:
      "我们不会承诺特定考试成绩。最终成绩受到语言基础、学习投入、备考周期和临场发挥等因素影响。平台提供的是针对性诊断、专业反馈和可执行的训练计划。",
  },
];
