"use client";

import type { AssessmentData } from "@/lib/types";
import { Textarea } from "@/components/shared/Textarea";
import { validateWritingFile } from "@/lib/writing-file";
import { FileUploader } from "./FileUploader";

interface StepWritingProps {
  data: AssessmentData;
  updateData: (patch: Partial<AssessmentData>) => void;
  errors: Record<string, string>;
}

const WRITING_PROMPTS = [
  {
    value: "prompt1",
    label: "Task 2 — 教育话题",
    prompt:
      "Some people believe that universities should focus on preparing students for specific careers, while others think universities should provide a broad education without a specific career goal. Discuss both views and give your own opinion.",
  },
  {
    value: "prompt2",
    label: "Task 2 — 科技话题",
    prompt:
      "In many countries, people are now living longer than ever before. Some people say an aging population creates problems for governments. Others think there are benefits if society has more elderly people. Discuss both views and give your opinion.",
  },
  {
    value: "prompt3",
    label: "Task 2 — 环境话题",
    prompt:
      "Some people believe that environmental problems are too big for individuals to solve, and that only governments and large companies can make a difference. To what extent do you agree or disagree?",
  },
  {
    value: "custom",
    label: "自选题目",
    prompt: "",
  },
];

export function StepWriting({ data, updateData, errors }: StepWritingProps) {
  const selectedPrompt = WRITING_PROMPTS.find(
    (p) => p.value === data.writingPrompt,
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">提交一篇作文</h2>
        <p className="mt-2 text-sm text-slate-500">
          选择一个写作题目，粘贴作文或选择文件。选择文件只在本机检查格式并记录文件名，文件不会上传或参与评分。以下题目均为本平台原创诊断题目，非IELTS官方真题。
        </p>
      </div>

      {/* Prompt selection */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          选择写作题目
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          {WRITING_PROMPTS.map((p) => (
            <button
              key={p.value}
              onClick={() =>
                updateData({ writingPrompt: p.value })
              }
              className={`rounded-xl border p-4 text-left transition-colors ${
                data.writingPrompt === p.value
                  ? "border-blue-500 bg-blue-50/30 ring-1 ring-blue-500/20"
                  : "border-slate-200 hover:border-slate-300"
              }`}
            >
              <span className="text-sm font-medium text-slate-900">
                {p.label}
              </span>
              {p.prompt && (
                <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                  {p.prompt}
                </p>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Text input */}
      <Textarea
        label="粘贴作文内容"
        placeholder="在此粘贴你的作文（Task 2建议250词以上）..."
        rows={10}
        value={data.writingText ?? ""}
        onChange={(e) => updateData({ writingText: e.target.value })}
        error={errors.writingText}
      />

      {/* File upload */}
      <div>
        <p className="mb-2 text-sm font-medium text-slate-700">或记录作文文件名</p>
        {data.writingFileName && <p className="mb-2 break-all text-sm">
          已记录 {data.writingFileName} <button type="button" onClick={() => updateData({ writingFileName: null })}>移除记录</button>
        </p>}
        {!data.writingFileName && <FileUploader
          label="选择作文文件"
          validateFile={validateWritingFile}
          onFileSelect={(file) =>
            updateData({ writingFileName: file.name })
          }
          accept=".pdf,.docx,.txt"
        />}
      </div>
    </div>
  );
}
