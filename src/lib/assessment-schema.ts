import { z } from "zod";

// Step 1: Target
export const step1Schema = z.object({
  currentScore: z
    .number({ required_error: "请选择当前分数" })
    .min(1, "请选择当前分数")
    .max(9, "分数范围为1-9"),
  targetScore: z
    .number({ required_error: "请选择目标分数" })
    .min(1, "请选择目标分数")
    .max(9, "分数范围为1-9"),
  examDate: z.string().min(1, "请选择考试日期"),
  purpose: z.string().min(1, "请选择考试目的"),
});

// Step 2: Four-subject scores
export const step2Schema = z.object({
  listeningScore: z.union([z.number().min(1).max(9), z.literal("not_taken")]),
  readingScore: z.union([z.number().min(1).max(9), z.literal("not_taken")]),
  writingScore: z.union([z.number().min(1).max(9), z.literal("not_taken")]),
  speakingScore: z.union([z.number().min(1).max(9), z.literal("not_taken")]),
});

// Step 3: Preparation
export const step3Schema = z.object({
  weeklyHours: z.string().min(1, "请选择每周可用时间"),
  prepDuration: z.string().min(1, "请选择已备考时长"),
  mainDifficulty: z.string().min(1, "请选择主要困难"),
  preferredService: z.string().optional(),
});

// Step 4: Diagnostic type
export const step4Schema = z.object({
  diagnosticType: z.enum(["writing", "speaking", "planning"], {
    required_error: "请选择一种诊断方式",
  }),
});

// Step 5A: Writing submission
export const step5aSchema = z.object({
  writingText: z.string().optional(),
  writingFileName: z.string().optional(),
  writingPrompt: z.string().optional(),
}).refine(
  (data) => data.writingText || data.writingFileName,
  { message: "请提交一篇作文或上传文件" }
);

// Step 5B: Speaking submission
export const step5bSchema = z.object({
  speakingPrompt: z.string().optional(),
}).refine(
  () => true, // Audio is in-memory, validated at the component level
);

// Step 6: Consent
export const step6Schema = z.object({
  consentGiven: z.literal(true, {
    errorMap: () => ({ message: "请阅读并同意隐私说明后继续" }),
  }),
});

// Full assessment data
export const assessmentDataSchema = z.object({
  currentScore: z.number().nullable(),
  targetScore: z.number().nullable(),
  examDate: z.string().nullable(),
  purpose: z.string().nullable(),
  listeningScore: z.union([z.number(), z.literal("not_taken")]).nullable(),
  readingScore: z.union([z.number(), z.literal("not_taken")]).nullable(),
  writingScore: z.union([z.number(), z.literal("not_taken")]).nullable(),
  speakingScore: z.union([z.number(), z.literal("not_taken")]).nullable(),
  weeklyHours: z.string().nullable(),
  prepDuration: z.string().nullable(),
  mainDifficulty: z.string().nullable(),
  preferredService: z.string().nullable(),
  diagnosticType: z.enum(["writing", "speaking", "planning"]).nullable(),
  writingText: z.string().nullable(),
  writingFileName: z.string().nullable(),
  writingPrompt: z.string().nullable(),
  audioDurationMs: z.number().nullable(),
  audioFileName: z.string().nullable(),
  speakingPrompt: z.string().nullable(),
  consentGiven: z.boolean(),
  currentStep: z.number(),
  isComplete: z.boolean(),
  startedAt: z.string().nullable(),
  completedAt: z.string().nullable(),
});

export type AssessmentFormData = z.infer<typeof assessmentDataSchema>;
