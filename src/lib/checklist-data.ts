// Shared checklist data — used by both /writing/checklists page and practice self-evaluation

export const TASK1_PRE_CHECKLIST = [
  "已确认图表类型（折线/柱状/饼图/表格/流程/地图/混合）",
  "理解数据代表的内容（已阅读标题和轴标签）",
  "已记录时间段和测量单位",
  "已扫描 3-5 个最重要的特征：最高值、最低值、最大变化、整体趋势/模式、异常/意外",
  "已决定概述——主要故事是什么？",
  "已决定分组策略",
  "已选择 4-8 个具体数据点（不是每个数字）",
];

export const TASK1_DURING_CHECKLIST = [
  "引言转述题目（未照抄）",
  "已包含清晰概述（单独段或引言最后一句）",
  "概述具体——提及实际趋势/模式，非模糊泛化",
  "概述不包含具体数据值（留给主体段）",
  "每个主体段有清晰焦点",
  "已使用正确的时态一贯用到底",
  "已包含具体数据支持每个关键点",
  "已使用比较语言",
  "句子开头多样化",
  "未经描述每个数据点——选择关键特征",
  "未解释为什么（'because of economic growth' → Task 2 的领地）",
];

export const TASK1_POST_CHECKLIST = [
  "字数：150-200 词",
  "概述存在且清晰",
  "时态一贯正确",
  "所有数据值准确（已对照图表核对）",
  "无句子直接照抄题目",
  "至少 2-3 个不同的趋势动词",
  "至少 2-3 个不同的副词",
  "拼写：常见词已检查",
  "冠词和介词已检查",
];

export const TASK2_PRE_CHECKLIST = [
  "已识别题型（观点/讨论/优劣势/问题解决/双问题/权衡/正负面）",
  "已识别问题的所有部分——数问号数量",
  "是否需要我的意见？是否需要讨论双方？是否需要方案？",
  "已决定立场（在引言结尾应清晰显现）",
  "已为每个主体段头脑风暴 2-3 个主要观点",
  "已为每个主要观点想出至少一个具体例子",
  "已决定段落结构",
  "未决定写背诵的引言",
];

export const TASK2_DURING_CHECKLIST = [
  "引言第一句设置语境（不太宽泛，不是陈词滥调）",
  "已转述题目",
  "论点/立场清晰陈述",
  "每个主体段以清晰主题句开头",
  "每个主体段围绕一个中心观点展开",
  "每个主要观点都有解释+支持",
  "已回答问题的所有部分",
  "如果题目要求我的意见，全文都清晰（不仅是开头和结尾）",
  "已使用具体例子",
  "结论总结立场（不同于引言用词）",
  "结论未引入新论点",
  "至少一个让步结构、一个条件结构、一个关系从句",
  "词汇学术化；连接词多样且自然",
];

export const TASK2_POST_CHECKLIST = [
  "字数：250-300 词",
  "问题的所有部分已回答",
  "立场从引言到结论一致",
  "每个段落有单一清晰焦点",
  "学术常见词拼写已检查",
  "冠词（a/an/the）、介词、主谓一致、时态已检查",
  "无修辞性问句、无个人轶事、无公式化短语、无虚假数据",
];

export type ChecklistGroup = {
  label: string;
  color: "green" | "blue" | "purple";
  items: string[];
};

export function getChecklistForTask(
  taskType: "task1" | "task2",
): ChecklistGroup[] {
  if (taskType === "task1") {
    return [
      { label: "写作前 (2-3 分钟)", color: "green", items: TASK1_PRE_CHECKLIST },
      { label: "写作中", color: "blue", items: TASK1_DURING_CHECKLIST },
      { label: "写作后", color: "purple", items: TASK1_POST_CHECKLIST },
    ];
  }
  return [
    { label: "写作前 (3-5 分钟)", color: "green", items: TASK2_PRE_CHECKLIST },
    { label: "写作中", color: "blue", items: TASK2_DURING_CHECKLIST },
    { label: "写作后", color: "purple", items: TASK2_POST_CHECKLIST },
  ];
}
