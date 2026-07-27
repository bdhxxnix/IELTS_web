import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Card } from "@/components/shared/Card";
import {
  ClipboardText,
  Microphone,
  ArrowsLeftRight,
  WarningCircle,
  ChatCircleText,
  CalendarCheck,
  Target,
  CalendarPlus,
  Export,
} from "@phosphor-icons/react/dist/ssr";

const tools = [
  { icon: ClipboardText, label: "写作诊断" },
  { icon: Microphone, label: "口语录音" },
  { icon: ArrowsLeftRight, label: "作文版本对比" },
  { icon: WarningCircle, label: "高频错误统计" },
  { icon: ChatCircleText, label: "教师反馈中心" },
  { icon: CalendarCheck, label: "考试倒计时" },
  { icon: Target, label: "每周冲刺计划" },
  { icon: CalendarPlus, label: "课程预约" },
  { icon: Export, label: "学习报告导出" },
];

const integrations = [
  { label: "微信登录", status: "即将支持" as const },
  { label: "微信支付", status: "即将支持" as const },
  { label: "邮件通知", status: "已支持" as const },
  { label: "日历提醒", status: "即将支持" as const },
  { label: "在线会议", status: "即将支持" as const },
  { label: "教师预约日历", status: "即将支持" as const },
  { label: "客服系统", status: "即将支持" as const },
];

export function ToolsSection() {
  return (
    <section className="bg-slate-50/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeader
          headline="把诊断、反馈、训练和复盘放在同一条学习路径上"
          subtext="从发现卡分点到针对性训练，再到效果检验，所有工具围绕同一个目标：让每一次学习都有明确目的。"
        />

        {/* Workflow chain */}
        <ScrollReveal>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-3 lg:gap-4">
            {["诊断", "反馈", "训练", "复盘", "改进"].map((step, i) => (
              <div key={step} className="flex items-center gap-3 lg:gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500 text-sm font-semibold text-white shadow-sm">
                  {step}
                </div>
                {i < 4 && (
                  <div className="hidden h-0.5 w-8 bg-blue-200 lg:block" />
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Tools grid */}
        <div className="mt-14 grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-9">
          {tools.map((tool, i) => (
            <ScrollReveal key={tool.label} delay={i * 0.04}>
              <Card className="flex flex-col items-center gap-2 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <tool.icon size={20} weight="duotone" />
                </div>
                <span className="text-xs font-medium text-slate-700">
                  {tool.label}
                </span>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        {/* Integrations */}
        <div className="mt-16">
          <p className="text-center text-sm font-medium text-slate-500">
            集成与扩展
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            {integrations.map((integration, i) => (
              <ScrollReveal key={integration.label} delay={i * 0.04}>
                <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600">
                  <span>{integration.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                      integration.status === "已支持"
                        ? "bg-green-100 text-green-700"
                        : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    {integration.status}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
