"use client";

import type { AssessmentData } from "@/lib/types";
import { SCORE_OPTIONS, PURPOSE_OPTIONS } from "@/lib/constants";
import { Select } from "@/components/shared/Select";
import { Input } from "@/components/shared/Input";

interface StepTargetProps {
  data: AssessmentData;
  updateData: (patch: Partial<AssessmentData>) => void;
  errors: Record<string, string>;
}

export function StepTarget({ data, updateData, errors }: StepTargetProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">你的目标</h2>
        <p className="mt-2 text-sm text-slate-500">请告诉我们你的当前水平和目标分数</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Select
          label="当前总分"
          options={SCORE_OPTIONS}
          placeholder="选择当前分数"
          value={data.currentScore?.toString() ?? ""}
          onChange={(e) =>
            updateData({
              currentScore: e.target.value ? Number(e.target.value) : null,
            })
          }
          error={errors.currentScore}
        />
        <Select
          label="目标分数"
          options={SCORE_OPTIONS}
          placeholder="选择目标分数"
          value={data.targetScore?.toString() ?? ""}
          onChange={(e) =>
            updateData({
              targetScore: e.target.value ? Number(e.target.value) : null,
            })
          }
          error={errors.targetScore}
        />
      </div>

      <Input
        label="考试日期"
        type="date"
        value={data.examDate ?? ""}
        onChange={(e) => updateData({ examDate: e.target.value })}
        error={errors.examDate}
      />

      <Select
        label="参加雅思的目的"
        options={PURPOSE_OPTIONS}
        placeholder="选择考试目的"
        value={data.purpose ?? ""}
        onChange={(e) => updateData({ purpose: e.target.value })}
        error={errors.purpose}
      />
    </div>
  );
}
