export type QuestionType = "fill-blank" | "choice" | "multiple-choice" | "map" | "matching";

export const listeningCategories: {
  type: QuestionType;
  label: string;
  icon: string;
  description: string;
  count: number;
  color: string;
  bgColor: string;
  textColor: string;
}[] = [
  {
    type: "fill-blank",
    label: "填空题",
    icon: "pencil",
    description: "在听力材料的信息空缺处填写正确的单词或数字。重点考察人名、地名、日期、电话号码和关键名词的听写能力。常见于 Section 1 和 Section 4。",
    count: 0,
    color: "bg-blue-500",
    bgColor: "bg-blue-50",
    textColor: "text-blue-600",
  },
  {
    type: "choice",
    label: "选择题",
    icon: "check-square",
    description: "从三个或四个选项中选出唯一正确的答案。重点考察对细节信息的准确理解和干扰项的识别能力。在四个 Section 中均有出现。",
    count: 0,
    color: "bg-amber-500",
    bgColor: "bg-amber-50",
    textColor: "text-amber-600",
  },
  {
    type: "multiple-choice",
    label: "多选题",
    icon: "squares-four",
    description: "从多个选项中选出2-3个正确答案。考察同时追踪多条信息和识别并列关系的能力。错选或漏选都会扣分。",
    count: 0,
    color: "bg-purple-500",
    bgColor: "bg-purple-50",
    textColor: "text-purple-600",
  },
  {
    type: "map",
    label: "地图题",
    icon: "map-pin",
    description: "根据听力描述在平面图上定位建筑、设施或路线。重点考察方位词（opposite, next to, behind, between）和空间逻辑的理解。常见于 Section 2。",
    count: 0,
    color: "bg-green-500",
    bgColor: "bg-green-50",
    textColor: "text-green-600",
  },
  {
    type: "matching",
    label: "配对题",
    icon: "arrows-left-right",
    description: "将两列信息根据听力内容进行配对。考察同义替换识别能力和对多个信息来源的同步追踪能力。常见于 Section 2 和 Section 3。",
    count: 0,
    color: "bg-rose-500",
    bgColor: "bg-rose-50",
    textColor: "text-rose-600",
  },
];
