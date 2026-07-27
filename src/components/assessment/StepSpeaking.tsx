"use client";

import type { AssessmentData } from "@/lib/types";
import { AudioRecorder } from "./AudioRecorder";
import { FileUploader } from "./FileUploader";

interface StepSpeakingProps {
  data: AssessmentData;
  updateData: (patch: Partial<AssessmentData>) => void;
  errors: Record<string, string>;
}

const SPEAKING_PROMPTS = [
  {
    value: "prompt1",
    label: "Part 2 — 人物描述",
    prompt:
      "Describe a person who has influenced your views on education or career. You should say: who this person is, how you know them, what they taught you, and explain how they influenced your decisions.",
  },
  {
    value: "prompt2",
    label: "Part 2 — 地点描述",
    prompt:
      "Describe a place you have visited that you found interesting for learning something new. You should say: where it is, when you went there, what you learned, and explain why you found it interesting.",
  },
  {
    value: "custom",
    label: "自选话题",
    prompt: "",
  },
];

export function StepSpeaking({ data, updateData }: StepSpeakingProps) {
  const selectedPrompt = SPEAKING_PROMPTS.find(
    (p) => p.value === data.speakingPrompt,
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">
          录制一段口语回答
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          选择一个话题，录制60-90秒的口语回答。以下话题均为本平台原创诊断题目，非IELTS官方真题。
        </p>
      </div>

      {/* Topic selection */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          选择口语话题
        </label>
        <div className="grid gap-3 sm:grid-cols-3">
          {SPEAKING_PROMPTS.map((p) => (
            <button
              key={p.value}
              onClick={() => updateData({ speakingPrompt: p.value })}
              className={`rounded-xl border p-4 text-left transition-colors ${
                data.speakingPrompt === p.value
                  ? "border-blue-500 bg-blue-50/30 ring-1 ring-blue-500/20"
                  : "border-slate-200 hover:border-slate-300"
              }`}
            >
              <span className="text-sm font-medium text-slate-900">
                {p.label}
              </span>
              {p.prompt && (
                <p className="mt-1 text-xs text-slate-500 line-clamp-3">
                  {p.prompt}
                </p>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Audio recorder */}
      <div>
        <p className="mb-2 text-sm font-medium text-slate-700">录制回答</p>
        <AudioRecorder
          onRecordingComplete={(durationMs) =>
            updateData({ audioDurationMs: durationMs })
          }
          maxDuration={90}
        />
      </div>

      {/* File upload fallback */}
      <div>
        <p className="mb-2 text-sm font-medium text-slate-700">
          或上传音频文件
        </p>
        <FileUploader
          onFileSelect={(file) =>
            updateData({ audioFileName: file.name })
          }
          accept=".mp3,.wav,.m4a,.webm"
        />
      </div>
    </div>
  );
}
