"use client";

import { useState } from "react";
import { Card } from "@/components/shared/Card";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/shared/Button";
import { ESSAY_PRICE, SPEAKING_PRICE, ONE_TO_ONE_PRICE } from "@/lib/constants";
import { Check } from "@phosphor-icons/react";
import { cn } from "@/lib/utils/cn";

const pricingTiers = [
  {
    name: "免费冲刺诊断",
    price: "¥0",
    features: [
      "学习背景分析",
      "写作或口语初步诊断",
      "主要瓶颈识别",
      "三项优先建议",
      "推荐备考方案",
    ],
    cta: "免费开始诊断",
    href: "/assessment",
    isFree: true,
  },
  {
    name: "单篇作文精批",
    price: `¥${ESSAY_PRICE}`,
    period: "/篇",
    features: [
      "教师逐句批注",
      "四项能力分析",
      "结构与论证反馈",
      "语法和词汇修改",
      "教师总结",
      "下一篇训练建议",
    ],
    cta: "提交作文",
    href: "/services/writing",
  },
  {
    name: "口语模拟考试",
    price: `¥${SPEAKING_PRICE}`,
    period: "/次",
    features: [
      "真人模拟口语考试",
      "回答表现分析",
      "教师反馈",
      "表达优化建议",
      "个性化训练方向",
    ],
    cta: "预约口语模考",
    href: "/services/speaking",
  },
  {
    name: "一对一冲刺课程",
    price: `¥${ONE_TO_ONE_PRICE}`,
    features: [
      "入学诊断",
      "个性化备考计划",
      "一对一教学",
      "课后训练任务",
      "写作或口语反馈",
      "阶段复盘",
    ],
    cta: "预约课程咨询",
    href: "/services/one-to-one",
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeader
          headline="按你当前最需要的帮助选择服务"
          subtext="你可以先完成免费诊断，再决定是否需要教师反馈或一对一课程。"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pricingTiers.map((tier, i) => (
            <ScrollReveal key={tier.name} delay={i * 0.1}>
              <Card
                className={cn(
                  "flex h-full flex-col",
                  tier.isFree &&
                    "border-blue-200 bg-blue-50/30 ring-1 ring-blue-100",
                  !tier.isFree && i === 1 && "ring-1 ring-slate-300",
                )}
              >
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-slate-900">
                    {tier.name}
                  </h3>
                  <div className="mt-2 flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-slate-900">
                      {tier.price}
                    </span>
                    {tier.period && (
                      <span className="text-sm text-slate-500">
                        {tier.period}
                      </span>
                    )}
                  </div>
                </div>

                <ul className="mb-6 flex-1 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        size={18}
                        weight="bold"
                        className="mt-0.5 flex-shrink-0 text-green-500"
                      />
                      <span className="text-sm text-slate-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={tier.isFree ? "primary" : i === 1 ? "cta" : "secondary"}
                  href={tier.href}
                  className="w-full"
                >
                  {tier.cta}
                </Button>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
