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
  Pencil,
  Lightbulb,
  ChatCircleDots,
  Scales,
  Question,
  ArrowsLeftRight,
  TrendUp,
  BookOpen,
  GraduationCap,
  Quotes,
  ClipboardText,
  WarningCircle,
  CheckSquare,
  CalendarCheck,
  ArrowRight,
  Star,
} from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "写作备考资料库",
  description: "基于官方雅思材料的完整写作知识库 — Task 1图表作文、Task 2议论文、词汇、语法、短语、模板、考官点评、常见错误。",
};

const task1Types = [
  { href: "/writing/task1/line-graph", label: "折线图", icon: ChartLine, desc: "趋势描述、变化速率、时间表达" },
  { href: "/writing/task1/bar-chart", label: "柱状图", icon: ChartBar, desc: "比较语言、静态与动态、排名" },
  { href: "/writing/task1/pie-chart", label: "饼图", icon: ChartPie, desc: "比例、分数、成分分布" },
  { href: "/writing/task1/table", label: "表格", icon: Table, desc: "数据选择、范围、高效比较" },
  { href: "/writing/task1/process", label: "流程图", icon: Gear, desc: "被动语态、顺序、线性与循环" },
  { href: "/writing/task1/map", label: "地图", icon: MapTrifold, desc: "空间语言、变化描述、时态控制" },
  { href: "/writing/task1/mixed-charts", label: "混合图", icon: ChartDonut, desc: "交叉引用、整合两个图表" },
];

const task2Types = [
  { href: "/writing/task2/opinion", label: "观点型", icon: Lightbulb, desc: "明确立场、一贯辩护" },
  { href: "/writing/task2/discussion", label: "讨论型", icon: ChatCircleDots, desc: "公正呈现双方、综合观点" },
  { href: "/writing/task2/advantages-disadvantages", label: "优劣势型", icon: Scales, desc: "平衡分析利弊" },
  { href: "/writing/task2/problems-solutions", label: "问题解决型", icon: Question, desc: "识别因果、提出对策" },
  { href: "/writing/task2/two-part", label: "双问题型", icon: ArrowsLeftRight, desc: "回答两个问题的完整平衡" },
  { href: "/writing/task2/outweigh", label: "权衡型", icon: TrendUp, desc: "论证何者更重要的标准" },
  { href: "/writing/task2/positive-negative", label: "正负面型", icon: Scales, desc: "评估趋势、给出判断" },
];

const resources = [
  { href: "/writing/vocabulary", label: "词汇数据库", icon: BookOpen, desc: "按话题组织的学术词汇、搭配和同义词", highlight: true },
  { href: "/writing/grammar", label: "语法库", icon: GraduationCap, desc: "高分语法模式及雅思范例" },
  { href: "/writing/phrases", label: "短语库", icon: Quotes, desc: "按写作功能组织的实用表达" },
  { href: "/writing/templates", label: "写作模板", icon: ClipboardText, desc: "灵活的框架，非死记硬背的脚本" },
  { href: "/writing/examiner-comments", label: "考官点评", icon: ChatCircleDots, desc: "真实考官评语汇总 — 理解评分逻辑" },
  { href: "/writing/common-mistakes", label: "常见错误", icon: WarningCircle, desc: "各分数段典型问题及修正方法" },
  { href: "/writing/checklists", label: "检查清单", icon: CheckSquare, desc: "写作前、中、后的实用清单" },
  { href: "/writing/study-plan", label: "学习计划", icon: CalendarCheck, desc: "8周 / 12周 / 4周备考方案" },
];

export default function WritingHubPage() {
  return (
    <div>
      {/* Hero */}
      <div className="mb-12">
        <div className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium tracking-[0.08em] text-blue-600 uppercase mb-4">
          写作备考
        </div>
        <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900 lg:text-4xl">
          雅思写作资料库
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-500 text-chinese">
          基于官方雅思材料整理的完整写作知识库。不只是一堆范文 — 每一篇都提取了可复用的写作知识，
          帮助你从 Band 6 系统提升到 Band 8+。
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-1 text-xs text-amber-700">
            <Star size={12} weight="fill" />
            官方来源优先
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-green-50 border border-green-200 px-2.5 py-1 text-xs text-green-700">
            考官点评驱动
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-purple-50 border border-purple-200 px-2.5 py-1 text-xs text-purple-700">
            可复用知识
          </span>
        </div>
      </div>

      {/* Practice CTA Banner */}
      <div className="mb-16 rounded-2xl border border-orange-200 bg-gradient-to-br from-orange-50 to-white p-5 lg:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
              <Pencil size={22} weight="duotone" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900">计时写作练习</h3>
              <p className="mt-0.5 text-sm text-slate-500 text-chinese">
                模拟真实考试环境 — 限时写作 + 字数统计 + 自评清单
              </p>
            </div>
          </div>
          <Link
            href="/writing/practice"
            className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 transition-colors flex-shrink-0"
          >
            开始练习
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Task 1 Section */}
      <section className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
            <ChartLine size={22} weight="duotone" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Task 1 — 图表作文</h2>
            <p className="text-sm text-slate-500">7 种图表类型 · 含官方范文分析与考官评语</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {task1Types.map((t, i) => (
            <ScrollReveal key={t.href} delay={i * 0.05}>
              <Link href={t.href} className="group block">
                <Card hover padding="lg" className="h-full">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-500 group-hover:bg-blue-100 transition-colors">
                      <t.icon size={20} weight="duotone" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {t.label}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500 text-chinese">
                        {t.desc}
                      </p>
                    </div>
                  </div>
                </Card>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Task 2 Section */}
      <section className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
            <Pencil size={22} weight="duotone" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Task 2 — 议论文</h2>
            <p className="text-sm text-slate-500">7 种题型 · 含完整结构与论证分析</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {task2Types.map((t, i) => (
            <ScrollReveal key={t.href} delay={i * 0.05}>
              <Link href={t.href} className="group block">
                <Card hover padding="lg" className="h-full">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500 group-hover:bg-orange-100 transition-colors">
                      <t.icon size={20} weight="duotone" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-slate-900 group-hover:text-orange-600 transition-colors">
                        {t.label}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500 text-chinese">
                        {t.desc}
                      </p>
                    </div>
                  </div>
                </Card>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Resources Section */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-600">
            <BookOpen size={22} weight="duotone" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900">备考资源</h2>
            <p className="text-sm text-slate-500">词汇、语法、模板、检查清单 + 学习计划</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {resources.map((r, i) => (
            <ScrollReveal key={r.href} delay={i * 0.05}>
              <Link href={r.href} className="group block">
                <Card hover padding="lg" className={`h-full ${r.highlight ? "border-blue-200 bg-blue-50/30" : ""}`}>
                  <div className="flex items-start gap-3">
                    <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl ${r.highlight ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-500"} group-hover:bg-green-50 group-hover:text-green-600 transition-colors`}>
                      <r.icon size={20} weight="duotone" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-slate-900 group-hover:text-green-600 transition-colors">
                        {r.label}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500 text-chinese">
                        {r.desc}
                      </p>
                    </div>
                  </div>
                </Card>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="mt-16 rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-6 lg:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">需要专业反馈？</h3>
            <p className="mt-1 text-sm text-slate-500 text-chinese">
              提交你的作文，获得基于四项评分标准的详细批改和建议。
            </p>
          </div>
          <Link
            href="/services/writing"
            className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-600 transition-colors flex-shrink-0"
          >
            作文精批
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
