"use client";

import { motion } from "motion/react";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";

export function FinalCTASection() {
  return (
    <section className="bg-orange-500 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <h2 className="text-3xl font-semibold tracking-[-0.01em] text-white lg:text-4xl">
            下一步，不是继续盲目刷题，而是先看清问题
          </h2>
          <p className="mx-auto mt-5 max-w-[55ch] text-base leading-relaxed text-white/85 lg:text-lg">
            完成一次免费冲刺诊断，了解你距离目标分数还差在哪里，以及接下来最值得投入时间的训练方向。
          </p>

          <div className="mt-8">
            <Button variant="white" size="lg" href="/assessment">
              免费生成我的冲刺诊断
            </Button>
            <p className="mt-3 text-sm text-white/70">
              约8分钟完成 | 无需立即购买课程
            </p>
          </div>

          {/* Preview card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <Card className="mx-auto mt-12 max-w-md text-left shadow-lg">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    诊断报告预览
                  </p>
                  <p className="text-xs text-slate-500">
                    约8分钟完成，即时生成初步分析
                  </p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">识别瓶颈</p>
                  <p className="font-medium text-slate-900">Task Response</p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">优先训练</p>
                  <p className="font-medium text-slate-900">论证链建立</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
