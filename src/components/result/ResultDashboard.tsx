"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { loadAssessmentResult } from "@/lib/storage";
import type { DiagnosticResult } from "@/lib/types";
import { ScoreSummary } from "./ScoreSummary";
import { SkillProfile } from "./SkillProfile";
import { BottleneckCard } from "./BottleneckCard";
import { PriorityPlan } from "./PriorityPlan";
import { ServiceRecommendation } from "./ServiceRecommendation";
import { Button } from "@/components/shared/Button";
import Link from "next/link";

export function ResultDashboard() {
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = loadAssessmentResult();
    if (stored) {
      setResult(stored);
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-500/30 border-t-blue-500" />
      </div>
    );
  }

  if (!result) {
    return (
      <div className="py-20 text-center">
        <p className="text-lg text-slate-600">未找到诊断结果</p>
        <p className="mt-2 text-sm text-slate-500">
          请先完成免费诊断以查看你的冲刺报告
        </p>
        <Button variant="primary" href="/assessment" className="mt-6">
          开始免费诊断
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="text-center"
      >
        <p className="text-sm font-medium text-blue-500">诊断报告</p>
        <h1 className="mt-1 text-3xl font-semibold text-slate-900">
          你的冲刺诊断报告
        </h1>
      </motion.div>

      {/* Score summary */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <ScoreSummary result={result} />
      </motion.div>

      {/* Skill profile */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <SkillProfile skills={result.skillProfile} />
      </motion.div>

      {/* Bottlenecks */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        <h2 className="mb-4 text-xl font-semibold text-slate-900">
          瓶颈分析
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          <BottleneckCard
            title="主要瓶颈"
            bottleneck={result.mainBottleneck}
          />
          <BottleneckCard
            title="次要问题"
            bottleneck={result.secondaryBottleneck}
          />
          <BottleneckCard
            title="高频问题"
            bottleneck={result.recurringProblem}
          />
        </div>
        <p className="mt-3 text-sm font-medium text-slate-700">
          最紧急优先事项：{result.mostUrgentPriority}
        </p>
      </motion.div>

      {/* Priority plan */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <PriorityPlan
          items={result.priorityPlan}
          workload={result.recommendedWeeklyWorkload}
        />
      </motion.div>

      {/* Service recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <ServiceRecommendation recommendations={result.serviceRecommendations} />
      </motion.div>

      {/* Continue self-study */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="text-center"
      >
        <Link
          href="/"
          className="text-sm text-slate-400 transition-colors hover:text-slate-600"
        >
          暂时继续自学 →
        </Link>
      </motion.div>

      {/* Disclaimer */}
      <p className="text-center text-xs text-slate-400 leading-relaxed">
        {result.disclaimer}
      </p>
    </div>
  );
}
