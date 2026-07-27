"use client";

import { motion } from "motion/react";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { PillBadge } from "@/components/shared/PillBadge";
import { BRAND_NAME } from "@/lib/constants";
import { ChartBar, Pencil, Microphone } from "@phosphor-icons/react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-400/25 via-blue-400/5 to-transparent pt-24 pb-16 lg:pt-28 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium tracking-[0.08em] text-blue-600 uppercase">
              为目标6.5-7.5分的考生设计
            </p>
            <h1 className="mt-5 text-4xl font-semibold tracking-[-0.02em] text-slate-900 leading-[1.15] lg:text-5xl">
              冲刺6.5、7或7.5，
              <br />
              先找到真正的卡分点
            </h1>
            <p className="mt-5 max-w-[55ch] text-base leading-relaxed text-slate-500 lg:text-lg">
              面向已有雅思基础、但写作或口语分数不稳定的中国考生。通过免费诊断、专业反馈与一对一指导，帮你把有限的备考时间用在最需要改善的地方。
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button variant="cta" size="lg" href="/assessment">
                免费生成我的冲刺诊断
              </Button>
              <Button variant="secondary" size="lg" href="/services/one-to-one">
                查看一对一冲刺方案
              </Button>
            </div>
            <p className="mt-3 text-sm text-slate-400">
              约8分钟 | 可选择写作或口语 | 生成个性化改进建议
            </p>

            {/* Trust indicators */}
            <div className="mt-8 flex flex-wrap gap-6">
              {[
                { icon: ChartBar, text: "原创诊断内容" },
                { icon: Pencil, text: "个性化改进建议" },
                { icon: Microphone, text: "真人教师服务" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-2 text-sm text-slate-500"
                >
                  <item.icon size={18} weight="duotone" className="text-blue-500" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Diagnostic Report Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <Card className="overflow-hidden !p-0 shadow-lg" padding="none">
              {/* Report header */}
              <div className="border-b border-slate-100 bg-slate-50/50 px-6 py-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-700">
                    冲刺诊断报告
                  </span>
                  <PillBadge variant="info">报告示例</PillBadge>
                </div>
              </div>

              {/* Report content */}
              <div className="space-y-5 px-6 py-5">
                {/* Score summary */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "当前水平", value: "6.0", color: "amber" as const },
                    { label: "目标分数", value: "7.0", color: "blue" as const },
                    { label: "距离考试", value: "42天", color: "blue" as const },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center">
                      <p className="text-xs text-slate-400">{stat.label}</p>
                      <p className="mt-1 font-mono text-xl font-bold text-slate-900">
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Bottleneck */}
                <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-4">
                  <p className="text-xs font-medium text-amber-700">主要瓶颈</p>
                  <p className="mt-1 text-sm font-semibold text-amber-900">
                    Task Response — 论证展开不足
                  </p>
                </div>

                {/* Skill bars */}
                <div className="space-y-3">
                  <p className="text-xs font-medium text-slate-500">四科能力概览</p>
                  <ProgressBar
                    label="Listening"
                    value={6.5}
                    max={9}
                    size="sm"
                    color="blue"
                    showValue
                  />
                  <ProgressBar
                    label="Reading"
                    value={6.0}
                    max={9}
                    size="sm"
                    color="blue"
                    showValue
                  />
                  <ProgressBar
                    label="Writing"
                    value={5.5}
                    max={9}
                    size="sm"
                    color="amber"
                    showValue
                  />
                  <ProgressBar
                    label="Speaking"
                    value={5.5}
                    max={9}
                    size="sm"
                    color="amber"
                    showValue
                  />
                </div>

                {/* Priority */}
                <div className="rounded-xl bg-blue-50/50 p-4">
                  <p className="text-xs font-medium text-blue-700">优先任务</p>
                  <p className="mt-1 text-sm text-blue-900">
                    建立完整的段落论证链
                  </p>
                </div>
              </div>

              {/* Report footer */}
              <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-3">
                <p className="text-center text-xs text-slate-400">
                  查看完整诊断示例
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
