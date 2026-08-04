import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import {
  ChartLine,
  ChartBar,
  ChartPie,
  Table,
  Gear,
  MapTrifold,
  ChartDonut,
  CaretLeft,
  Star,
  Lightbulb,
  WarningCircle,
} from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "Task 1 — 图表作文",
  description: "IELTS Writing Task 1 完整指南 — 7种图表类型，含官方范文分析、高分词汇、语法模式和考官评语。",
};

const chartTypes = [
  {
    href: "/writing/task1/line-graph",
    label: "折线图 Line Graph",
    icon: ChartLine,
    color: "blue",
    desc: "趋势描述、变化速率、时间表达、分组策略",
    skills: ["趋势词汇", "副词修饰", "时间表达", "峰值/低谷描述"],
  },
  {
    href: "/writing/task1/bar-chart",
    label: "柱状图 Bar Chart",
    icon: ChartBar,
    color: "blue",
    desc: "比较语言、静态与动态、排名、分组",
    skills: ["比较级/最高级", "排名表达", "respectively用法", "静态vs动态"],
  },
  {
    href: "/writing/task1/pie-chart",
    label: "饼图 Pie Chart",
    icon: ChartPie,
    color: "blue",
    desc: "比例、分数、成分分布、百分比变化",
    skills: ["比例表达", "分数用法", "百分比vs百分点", "多饼图比较"],
  },
  {
    href: "/writing/task1/table",
    label: "表格 Table",
    icon: Table,
    color: "blue",
    desc: "数据选择、范围描述、高效比较",
    skills: ["数据筛选", "极值识别", "范围表达", "行/列比较"],
  },
  {
    href: "/writing/task1/process",
    label: "流程图 Process",
    icon: Gear,
    color: "blue",
    desc: "被动语态、顺序语言、线性与循环",
    skills: ["被动语态", "顺序连接词", "阶段分组", "目的表达"],
  },
  {
    href: "/writing/task1/map",
    label: "地图 Map",
    icon: MapTrifold,
    color: "blue",
    desc: "空间语言、变化描述、时态控制",
    skills: ["方位介词", "变化动词", "时态切换", "区域分组"],
  },
  {
    href: "/writing/task1/mixed-charts",
    label: "混合图 Mixed Charts",
    icon: ChartDonut,
    color: "blue",
    desc: "交叉引用、整合两个图表、发现关联",
    skills: ["交叉引用", "关联分析", "双图概述", "语言切换"],
  },
];

const keyPrinciples = [
  {
    title: "概述是成败关键",
    icon: Star,
    desc: "没有清晰概述 = Task Achievement 上限 Band 6。概述必须具体，不能只说'有变化'。",
  },
  {
    title: "选择性而非穷举性",
    icon: Lightbulb,
    desc: "描述最重要的 4-6 个数据点，不是所有数据。考官想看的是你区分主次的能力。",
  },
  {
    title: "不要解释原因",
    icon: WarningCircle,
    desc: "Task 1 是描述性写作，不需要分析'为什么会这样'。因果分析属于 Task 2。",
  },
];

export default function Task1HubPage() {
  return (
    <div>
      <Link
        href="/writing"
        className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6"
      >
        <CaretLeft size={16} />
        返回写作资料库
      </Link>

      <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">Task 1 — 图表作文</h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-500 text-chinese">
        学术类 Task 1 要求你在 20 分钟内写一篇至少 150 词的报告，描述和总结图表中的数据。
        以下是 7 种常见图表类型的完整指南，每种包含官方范文分析、高分词汇和语法模式。
      </p>

      {/* Key Principles */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {keyPrinciples.map((p, i) => (
          <ScrollReveal key={p.title} delay={i * 0.1}>
            <Card padding="lg" className="h-full border-l-4 border-l-blue-400">
              <div className="flex items-center gap-2 mb-2">
                <p.icon size={18} weight="duotone" className="text-blue-500" />
                <h3 className="text-sm font-semibold text-slate-900">{p.title}</h3>
              </div>
              <p className="text-xs leading-relaxed text-slate-500 text-chinese">{p.desc}</p>
            </Card>
          </ScrollReveal>
        ))}
      </div>

      {/* Chart Type Cards */}
      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {chartTypes.map((t, i) => (
          <ScrollReveal key={t.href} delay={i * 0.06}>
            <Link href={t.href} className="group block">
              <Card hover padding="lg" className="h-full">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-500 group-hover:bg-blue-100 transition-colors">
                    <t.icon size={24} weight="duotone" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {t.label}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500 text-chinese">
                      {t.desc}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {t.skills.map((s) => (
                        <span
                          key={s}
                          className="inline-block rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          </ScrollReveal>
        ))}
      </div>

      {/* Scoring reminder */}
      <div className="mt-12 rounded-2xl border border-amber-200 bg-amber-50/50 p-6">
        <p className="text-sm leading-relaxed text-slate-600 text-chinese">
          <strong className="text-slate-800">评分提醒：</strong>
          Task 1 占总分的 1/3。四项评分标准：Task Achievement（任务完成）、Coherence & Cohesion（连贯与衔接）、
          Lexical Resource（词汇资源）、Grammatical Range & Accuracy（语法范围与准确性）。每项占 25%。
        </p>
      </div>
    </div>
  );
}
