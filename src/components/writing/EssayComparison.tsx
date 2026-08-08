"use client";

import { Article, Star, User } from "@phosphor-icons/react";

interface EssayComparisonProps {
  userEssay: string;
  modelAnswer: string;
  userWordCount: number;
  modelWordCount: number;
  band?: string;
  source?: string;
}

export function EssayComparison({
  userEssay,
  modelAnswer,
  userWordCount,
  modelWordCount,
  band = "",
  source = "",
}: EssayComparisonProps) {
  if (!userEssay.trim() && !modelAnswer.trim()) return null;

  return (
    <div className="mt-8">
      <h3 className="text-base font-semibold text-slate-900">作文对比</h3>
      <p className="mt-1 text-sm text-slate-500 text-chinese">
        将你的作文与参考范文并排对比，找出差距和改进方向
      </p>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {/* User Essay — Left */}
        <div className="rounded-xl border-2 border-blue-200 bg-white overflow-hidden">
          <div className="flex items-center justify-between border-b border-blue-100 bg-blue-50/50 px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <User size={14} weight="fill" />
              </div>
              <span className="text-sm font-semibold text-slate-800">
                你的作文
              </span>
            </div>
            <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-mono font-medium text-blue-700">
              {userWordCount} 词
            </span>
          </div>
          <div className="max-h-[500px] overflow-y-auto p-4">
            {userEssay.trim() ? (
              <p className="text-sm leading-relaxed text-slate-700 whitespace-pre-line">
                {userEssay}
              </p>
            ) : (
              <p className="text-sm text-slate-400 italic text-chinese">
                未提交作文内容
              </p>
            )}
          </div>
        </div>

        {/* Model Answer — Right */}
        <div className="rounded-xl border-2 border-green-200 bg-white overflow-hidden">
          <div className="flex items-center justify-between border-b border-green-100 bg-green-50/50 px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-green-100 text-green-600">
                <Star size={14} weight="fill" />
              </div>
              <span className="text-sm font-semibold text-slate-800">
                参考范文
              </span>
              {band && (
                <span className="rounded-full bg-green-200/50 px-1.5 py-0.5 text-[11px] font-medium text-green-700">
                  {band}
                </span>
              )}
            </div>
            <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-mono font-medium text-green-700">
              {modelWordCount} 词
            </span>
          </div>
          <div className="max-h-[500px] overflow-y-auto p-4">
            {modelAnswer.trim() ? (
              <div className="text-sm leading-relaxed text-slate-700 whitespace-pre-line">
                {modelAnswer}
              </div>
            ) : (
              <p className="text-sm text-slate-400 italic">暂无范文</p>
            )}
            {source && (
              <p className="mt-3 border-t border-green-100 pt-3 text-xs text-slate-400">
                来源：{source}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
