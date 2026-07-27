import { Card } from "@/components/shared/Card";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { PillBadge } from "@/components/shared/PillBadge";
import {
  ClipboardText,
  Pencil,
  Microphone,
  User,
  ChartLine,
  Sparkle,
} from "@phosphor-icons/react/dist/ssr";

const features = [
  {
    number: "01",
    icon: ClipboardText,
    title: "免费冲刺诊断",
    subtitle: "提供当前成绩与目标，选择写作或口语诊断方式",
    description:
      "输入当前各科成绩、目标分数、考试日期和每周可用时间，系统帮你初步定位最需要关注的方向。",
    visual: (
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "当前总分", value: "6.0" },
            { label: "目标分数", value: "7.0" },
            { label: "考试日期", value: "2026-09-15" },
            { label: "每周学时", value: "10-20h" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-slate-100 bg-slate-50 p-3"
            >
              <p className="text-xs text-slate-400">{item.label}</p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-slate-900">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    number: "02",
    icon: Pencil,
    title: "写作初步分析",
    subtitle: "基于雅思四项评分维度进行结构化诊断",
    description:
      "从Task Response、Coherence and Cohesion、Lexical Resource、Grammatical Range四个维度分析你的作文，识别段落结构、论证展开和高频错误。",
    visual: (
      <div className="space-y-3">
        {[
          { label: "Task Response", value: 5.5 },
          { label: "Coherence & Cohesion", value: 6.0 },
          { label: "Lexical Resource", value: 6.5 },
          { label: "Grammatical Range", value: 5.5 },
        ].map((skill) => (
          <ProgressBar
            key={skill.label}
            label={skill.label}
            value={skill.value}
            max={9}
            size="sm"
            color={skill.value < 6 ? "amber" : "blue"}
            showValue
          />
        ))}
        <p className="text-xs text-slate-400 italic">
          自动分析仅用于学习诊断，不代表IELTS官方评分结果。
        </p>
      </div>
    ),
  },
  {
    number: "03",
    icon: Sparkle,
    title: "作文深度精批",
    subtitle: "教师逐句批注，从论证到语法全面反馈",
    description:
      "好的批改不只是告诉你哪里错了，还要帮助你理解为什么错，以及下一篇应该如何避免。包括句子级注释、结构反馈、语法修改和段落重写示范。",
    visual: (
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="space-y-3">
          {[
            "教师逐句批注与修改建议",
            "四项评分维度深度分析",
            "段落结构与论证逻辑反馈",
            "语法与词汇精准修正",
            "高频重复错误总结",
            "下一篇写作训练建议",
          ].map((item) => (
            <div key={item} className="flex items-start gap-2.5">
              <div className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-green-100">
                <svg
                  className="h-2.5 w-2.5 text-green-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <span className="text-sm text-slate-600">{item}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    number: "04",
    icon: Microphone,
    title: "口语诊断与模拟考试",
    subtitle: "录音分析 + 教师反馈，了解口语真实水平",
    description:
      "支持录音上传或在线录制，分析回答时长、停顿频率和表达流畅度。教师提供文字或语音反馈，并可预约完整口语模拟考试。",
    visual: (
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        {/* Waveform placeholder */}
        <div className="flex h-12 items-end gap-0.5">
          {Array.from({ length: 32 }).map((_, i) => {
            const heights = [30, 60, 45, 80, 55, 90, 70, 95, 50, 85, 65, 40, 75, 55, 88, 100, 60, 45, 70, 85, 50, 65, 80, 55, 90, 70, 40, 60, 75, 50, 85, 55];
            return (
              <div
                key={i}
                className="flex-1 rounded-full bg-blue-500"
                style={{ height: `${heights[i % heights.length]}%`, opacity: 0.3 + (heights[i % heights.length] / 200) }}
              />
            );
          })}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <PillBadge variant="info">录音时长: 01:23</PillBadge>
          <span className="text-xs text-slate-400">口语模考示例</span>
        </div>
      </div>
    ),
  },
  {
    number: "05",
    icon: User,
    title: "一对一冲刺计划",
    subtitle: "基于目标、时间和弱点制定个人化方案",
    description:
      "教师根据你的目标分数、剩余备考时间、当前弱点和每周安排，制定包含写作训练频率、口语练习计划和阶段性复盘节点的完整冲刺方案。",
    visual: (
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-4">
          {[
            { label: "目标", value: "7.0", color: "bg-blue-500" },
            { label: "剩余", value: "42天", color: "bg-blue-400" },
            { label: "重点", value: "写作", color: "bg-amber-500" },
          ].map((step) => (
            <div key={step.label} className="flex items-center gap-2">
              <div className={`h-3 w-3 rounded-full ${step.color}`} />
              <div>
                <p className="text-xs text-slate-400">{step.label}</p>
                <p className="font-mono text-sm font-semibold text-slate-900">
                  {step.value}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-[10px] font-bold text-blue-600">1</span>
              <span>建立论证链</span>
            </div>
          </div>
          <div className="h-4 w-px bg-slate-200" />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-400">2</span>
              <span className="text-slate-400">复杂句训练</span>
            </div>
          </div>
          <div className="h-4 w-px bg-slate-200" />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-400">3</span>
              <span className="text-slate-400">模考检验</span>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    number: "06",
    icon: ChartLine,
    title: "个人进步记录",
    subtitle: "追踪错误变化，复盘训练效果",
    description:
      "记录作文版本历史、重复错误变化趋势、口语练习记录和教师反馈，让你清晰看到自己的进步轨迹和当前最需要关注的问题。",
    visual: (
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "已提交作文", value: "12篇" },
            { label: "口语练习", value: "8次" },
            { label: "高频错误", value: "减少40%" },
            { label: "当前优先级", value: "论证展开" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-slate-200 bg-white p-3"
            >
              <p className="text-xs text-slate-400">{item.label}</p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-slate-900">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

export function FeaturesSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeader
          headline="从诊断到反馈，让每一次练习都有明确目的"
          subtext="六步体系帮你从模糊的「需要提高」走向具体的「先改这个，再练那个」。"
        />

        <div className="mt-14 space-y-16 lg:space-y-24">
          {features.map((feature, i) => {
            const isLeft = i % 2 === 0;
            return (
              <ScrollReveal key={feature.number} delay={i * 0.05}>
                <div
                  className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                    !isLeft ? "lg:[direction:rtl]" : ""
                  }`}
                >
                  {/* Content */}
                  <div className={!isLeft ? "lg:[direction:ltr]" : ""}>
                    <div className="mb-3 flex items-center gap-3">
                      <span className="font-mono text-sm font-bold text-blue-500">
                        {feature.number}
                      </span>
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                        <feature.icon size={20} weight="duotone" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-semibold text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-blue-500">
                      {feature.subtitle}
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-slate-500 text-chinese max-w-[55ch]">
                      {feature.description}
                    </p>
                  </div>

                  {/* Visual */}
                  <div className={!isLeft ? "lg:[direction:ltr]" : ""}>
                    <Card>{feature.visual}</Card>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
