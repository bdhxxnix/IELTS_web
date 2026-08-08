"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card } from "@/components/shared/Card";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { PillBadge } from "@/components/shared/PillBadge";
import {
  Star,
  Target,
  Clock,
  CaretDown,
  Eye,
} from "@phosphor-icons/react";

export function DiagnosticSample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-6 py-4 text-left hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
            <Eye size={18} weight="duotone" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">
              查看诊断报告示例
            </p>
            <p className="text-xs text-slate-500">
              完成诊断后你将获得类似的个性化分析报告
            </p>
          </div>
        </div>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <CaretDown size={18} className="text-slate-400" />
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-slate-100 px-6 py-5">
              <Card className="overflow-hidden !p-0 shadow-md" padding="none">
                {/* Report header */}
                <div className="border-b border-slate-100 bg-slate-50/50 px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                        <Star size={16} weight="fill" />
                      </div>
                      <span className="text-sm font-semibold text-slate-700">
                        冲刺诊断报告
                      </span>
                    </div>
                    <PillBadge variant="info">报告示例</PillBadge>
                  </div>
                </div>

                {/* Report content */}
                <div className="space-y-5 px-6 py-5">
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { label: "当前水平", value: "6.0", accent: "text-amber-600" },
                      { label: "目标分数", value: "7.0", accent: "text-blue-600" },
                      { label: "距离考试", value: "42天", accent: "text-blue-600" },
                    ].map((stat) => (
                      <div key={stat.label} className="rounded-xl border border-slate-100 bg-slate-50/50 p-3 text-center">
                        <p className="text-xs text-slate-400">{stat.label}</p>
                        <p className={`mt-1 font-mono text-xl font-bold ${stat.accent}`}>
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-4">
                    <div className="flex items-center gap-2">
                      <Target size={16} weight="fill" className="text-amber-500" />
                      <p className="text-xs font-medium text-amber-700">主要瓶颈</p>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-amber-900">
                      Task Response — 论证展开不足
                    </p>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-medium text-slate-500">四科能力概览</p>
                    <ProgressBar label="Listening" value={6.5} max={9} size="sm" color="blue" showValue />
                    <ProgressBar label="Reading" value={6.0} max={9} size="sm" color="blue" showValue />
                    <ProgressBar label="Writing" value={5.5} max={9} size="sm" color="amber" showValue />
                    <ProgressBar label="Speaking" value={5.5} max={9} size="sm" color="amber" showValue />
                  </div>

                  <div className="rounded-xl bg-blue-50/50 p-4">
                    <div className="flex items-center gap-2">
                      <Clock size={16} weight="fill" className="text-blue-500" />
                      <p className="text-xs font-medium text-blue-700">优先任务</p>
                    </div>
                    <p className="mt-1 text-sm text-blue-900">建立完整的段落论证链</p>
                  </div>
                </div>

                <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-3">
                  <p className="text-center text-xs text-slate-400">
                    完成诊断后你将获得个性化分析报告
                  </p>
                </div>
              </Card>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
