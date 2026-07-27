"use client";

import type { AssessmentData } from "@/lib/types";
import {
  STUDY_HOURS_OPTIONS,
  PREP_DURATION_OPTIONS,
  DIFFICULTY_OPTIONS,
} from "@/lib/constants";
import { Select } from "@/components/shared/Select";

interface StepPrepProps {
  data: AssessmentData;
  updateData: (patch: Partial<AssessmentData>) => void;
  errors: Record<string, string>;
}

export function StepPrep({ data, updateData, errors }: StepPrepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">备考情况</h2>
        <p className="mt-2 text-sm text-slate-500">
          了解你的时间和现状，帮你制定更合理的计划
        </p>
      </div>

      <Select
        label="每周可投入的备考时间"
        options={STUDY_HOURS_OPTIONS}
        placeholder="选择每周时间"
        value={data.weeklyHours ?? ""}
        onChange={(e) => updateData({ weeklyHours: e.target.value })}
        error={errors.weeklyHours}
      />

      <Select
        label="已备考时长"
        options={PREP_DURATION_OPTIONS}
        placeholder="选择备考时长"
        value={data.prepDuration ?? ""}
        onChange={(e) => updateData({ prepDuration: e.target.value })}
        error={errors.prepDuration}
      />

      <Select
        label="目前最大的困难"
        options={DIFFICULTY_OPTIONS}
        placeholder="选择主要困难"
        value={data.mainDifficulty ?? ""}
        onChange={(e) => updateData({ mainDifficulty: e.target.value })}
        error={errors.mainDifficulty}
      />
    </div>
  );
}
