"use client";

import type { AssessmentData } from "@/lib/types";

interface StepConsentProps {
  data: AssessmentData;
  updateData: (patch: Partial<AssessmentData>) => void;
  errors: Record<string, string>;
}

export function StepConsent({ data, updateData, errors }: StepConsentProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">隐私与确认</h2>
        <p className="mt-2 text-sm text-slate-500">
          在提交诊断前，请阅读以下说明并确认同意。
        </p>
      </div>

      {/* Privacy explanation */}
      <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/50 p-6">
        <h3 className="text-sm font-semibold text-slate-900">信息使用说明</h3>
        <ul className="space-y-3 text-sm text-slate-600">
          <li className="flex gap-2.5">
            <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-[10px] font-bold text-blue-600">
              1
            </span>
            <span>
              你提交的成绩信息和学习数据将用于生成个性化的冲刺诊断报告。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-[10px] font-bold text-blue-600">
              2
            </span>
            <span>
              提交的作文和录音可能经过自动分析处理。如果你选择了教师服务，相关内容会对提供服务的教师可见。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-[10px] font-bold text-blue-600">
              3
            </span>
            <span>
              你的诊断数据保存于本地浏览器中。你可以随时在浏览器设置中清除数据，或联系客服申请删除。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-[10px] font-bold text-blue-600">
              4
            </span>
            <span>
              本平台不会在未经你明确同意的情况下，将你的作文、录音或个人信息用于其他目的或分享给第三方。
            </span>
          </li>
        </ul>
      </div>

      {/* Consent checkbox */}
      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={data.consentGiven}
            onChange={(e) => updateData({ consentGiven: e.target.checked })}
            className="mt-0.5 h-5 w-5 rounded border-slate-300 text-blue-500 focus:ring-blue-500/20"
          />
          <span className="text-sm text-slate-700">
            我已阅读并理解以上说明，同意按照上述方式使用我提交的信息。我确认我有权提交所上传的内容。
          </span>
        </label>
        {errors.consentGiven && (
          <p className="mt-2 text-sm text-red-500" role="alert">
            {errors.consentGiven}
          </p>
        )}
      </div>
    </div>
  );
}
