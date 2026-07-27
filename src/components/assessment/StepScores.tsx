"use client";

import type { AssessmentData } from "@/lib/types";
import { SCORE_OPTIONS } from "@/lib/constants";
import { Select } from "@/components/shared/Select";

interface StepScoresProps {
  data: AssessmentData;
  updateData: (patch: Partial<AssessmentData>) => void;
  errors: Record<string, string>;
}

const SUBJECTS = [
  { key: "listeningScore" as const, label: "听力 (Listening)" },
  { key: "readingScore" as const, label: "阅读 (Reading)" },
  { key: "writingScore" as const, label: "写作 (Writing)" },
  { key: "speakingScore" as const, label: "口语 (Speaking)" },
];

export function StepScores({ data, updateData, errors }: StepScoresProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">四科情况</h2>
        <p className="mt-2 text-sm text-slate-500">
          请填写最近一次考试中各科的成绩。如尚未参加考试，可选择「尚未参加」。
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {SUBJECTS.map(({ key, label }) => (
          <Select
            key={key}
            label={label}
            options={SCORE_OPTIONS}
            placeholder="选择分数"
            value={
              data[key] !== null ? data[key]!.toString() : ""
            }
            onChange={(e) => {
              const val = e.target.value;
              updateData({
                [key]:
                  val === "not_taken"
                    ? "not_taken"
                    : val
                      ? Number(val)
                      : null,
              });
            }}
            error={errors[key]}
          />
        ))}
      </div>
    </div>
  );
}
