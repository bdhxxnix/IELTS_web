// ============================================
// Editable Placeholders
// Replace all [BRACKETED] values before launch
// ============================================

export const BRAND_NAME = "[BRAND_NAME]";
export const ESSAY_PRICE = "[ESSAY_PRICE]";
export const SPEAKING_PRICE = "[SPEAKING_PRICE]";
export const ONE_TO_ONE_PRICE = "[ONE_TO_ONE_PRICE]";
export const CONTACT_INFORMATION = "[CONTACT_INFORMATION]";
export const RETURN_TIME = "[RETURN_TIME]";

// ============================================
// Assessment Options
// ============================================

export const SCORE_OPTIONS = [
  { value: "not_taken", label: "尚未参加考试" },
  { value: "4.0", label: "4.0" },
  { value: "4.5", label: "4.5" },
  { value: "5.0", label: "5.0" },
  { value: "5.5", label: "5.5" },
  { value: "6.0", label: "6.0" },
  { value: "6.5", label: "6.5" },
  { value: "7.0", label: "7.0" },
  { value: "7.5", label: "7.5" },
  { value: "8.0", label: "8.0" },
  { value: "8.5", label: "8.5" },
  { value: "9.0", label: "9.0" },
];

export const PURPOSE_OPTIONS = [
  { value: "study_abroad", label: "海外留学申请" },
  { value: "immigration", label: "移民申请" },
  { value: "work", label: "海外就业" },
  { value: "self_improvement", label: "自我提升" },
  { value: "other", label: "其他" },
];

export const DIFFICULTY_OPTIONS = [
  { value: "writing", label: "写作" },
  { value: "speaking", label: "口语" },
  { value: "reading", label: "阅读" },
  { value: "listening", label: "听力" },
  { value: "time_management", label: "时间管理" },
  { value: "exam_anxiety", label: "考试焦虑" },
  { value: "vocabulary", label: "词汇量不足" },
  { value: "grammar", label: "语法准确性" },
];

export const DIAGNOSTIC_TYPES = [
  {
    value: "writing",
    title: "写作诊断",
    description: "提交一篇作文，获得四项评分维度的初步分析",
    icon: "pencil",
  },
  {
    value: "speaking",
    title: "口语诊断",
    description: "录制一段口语回答，了解表达流畅度与问题分布",
    icon: "microphone",
  },
  {
    value: "planning",
    title: "综合备考诊断",
    description: "仅根据你的成绩和目标，生成备考优先级分析",
    icon: "target",
  },
] as const;

export const STUDY_HOURS_OPTIONS = [
  { value: "lt5", label: "每周少于5小时" },
  { value: "5to10", label: "每周5-10小时" },
  { value: "10to20", label: "每周10-20小时" },
  { value: "gt20", label: "每周20小时以上" },
];

export const PREP_DURATION_OPTIONS = [
  { value: "lt1m", label: "不到1个月" },
  { value: "1to3m", label: "1-3个月" },
  { value: "3to6m", label: "3-6个月" },
  { value: "gt6m", label: "6个月以上" },
];

// ============================================
// Navigation Links
// ============================================

export const NAV_LINKS = [
  { href: "/assessment", label: "免费诊断" },
  { href: "/tips/scoring", label: "评分标准" },
  { href: "/tips/strategies", label: "答题技巧" },
  { href: "/tips/requirements", label: "能力需求" },
  { href: "/listening", label: "听力" },
  { href: "/writing", label: "写作" },
  { href: "/services/writing", label: "作文精批" },
  { href: "/services/speaking", label: "口语模考" },
  { href: "/services/one-to-one", label: "一对一课程" },
];

// ============================================
// Analytics Event Names (prepared, not active)
// ============================================

export const ANALYTICS_EVENTS = {
  HERO_ASSESSMENT_CLICK: "hero_assessment_click",
  ASSESSMENT_START: "assessment_start",
  ASSESSMENT_STEP_COMPLETE: "assessment_step_complete",
  WRITING_UPLOAD: "writing_upload",
  SPEAKING_RECORDING_COMPLETE: "speaking_recording_complete",
  ASSESSMENT_SUBMIT: "assessment_submit",
  RESULT_VIEW: "result_view",
  ESSAY_SERVICE_CLICK: "essay_service_click",
  SPEAKING_SERVICE_CLICK: "speaking_service_click",
  ONE_TO_ONE_CLICK: "one_to_one_consultation_click",
  PRICING_VIEW: "pricing_view",
  FAQ_OPEN: "faq_open",
  CONSULTATION_SUBMIT: "consultation_submit",
} as const;

// ============================================
// Trademark Disclaimer
// ============================================

export const TRADEMARK_DISCLAIMER =
  "IELTS及「雅思」为相关权利人的商标。本网站为独立语言学习与考试辅导平台，与British Council、IDP及Cambridge University Press & Assessment不存在隶属、赞助或官方合作关系，除非另有明确书面说明。";
