"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";
import {
  CaretDown,
  Pencil,
  ChartLine,
  ChartBar,
  ChartPie,
  Table,
  Gear,
  MapTrifold,
  ChartDonut,
  Article,
  ChatCircleDots,
  Scales,
  Lightbulb,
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
  Timer,
} from "@phosphor-icons/react/dist/ssr";

const sidebarLinks = [
  {
    group: "Task 1 — 图表作文",
    icon: ChartLine,
    items: [
      { href: "/writing/task1", label: "Task 1 概览", icon: Article },
      { href: "/writing/task1/line-graph", label: "折线图 Line Graph", icon: ChartLine },
      { href: "/writing/task1/bar-chart", label: "柱状图 Bar Chart", icon: ChartBar },
      { href: "/writing/task1/pie-chart", label: "饼图 Pie Chart", icon: ChartPie },
      { href: "/writing/task1/table", label: "表格 Table", icon: Table },
      { href: "/writing/task1/process", label: "流程图 Process", icon: Gear },
      { href: "/writing/task1/map", label: "地图 Map", icon: MapTrifold },
      { href: "/writing/task1/mixed-charts", label: "混合图 Mixed", icon: ChartDonut },
    ],
  },
  {
    group: "Task 2 — 议论文",
    icon: Pencil,
    items: [
      { href: "/writing/task2", label: "Task 2 概览", icon: Article },
      { href: "/writing/task2/opinion", label: "观点型 Opinion", icon: Lightbulb },
      { href: "/writing/task2/discussion", label: "讨论型 Discussion", icon: ChatCircleDots },
      { href: "/writing/task2/advantages-disadvantages", label: "优劣势型 Adv & Disadv", icon: Scales },
      { href: "/writing/task2/problems-solutions", label: "问题解决型 Problem & Solution", icon: Question },
      { href: "/writing/task2/two-part", label: "双问题型 Two-Part", icon: ArrowsLeftRight },
      { href: "/writing/task2/outweigh", label: "权衡型 Outweigh", icon: TrendUp },
      { href: "/writing/task2/positive-negative", label: "正负面型 Positive/Negative", icon: Scales },
    ],
  },
  {
    group: "备考资源",
    icon: BookOpen,
    items: [
      { href: "/writing/vocabulary", label: "词汇数据库", icon: BookOpen },
      { href: "/writing/grammar", label: "语法库", icon: GraduationCap },
      { href: "/writing/phrases", label: "短语库", icon: Quotes },
      { href: "/writing/templates", label: "写作模板", icon: ClipboardText },
      { href: "/writing/examiner-comments", label: "考官点评", icon: ChatCircleDots },
      { href: "/writing/common-mistakes", label: "常见错误", icon: WarningCircle },
      { href: "/writing/checklists", label: "检查清单", icon: CheckSquare },
      { href: "/writing/study-plan", label: "学习计划", icon: CalendarCheck },
    ],
  },
];

export function WritingSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-56 flex-shrink-0 lg:block">
      <nav className="sticky top-24 space-y-6">
        <Link
          href="/writing"
          className={cn(
            "block text-sm font-semibold text-slate-900 hover:text-blue-500 transition-colors",
            pathname === "/writing" && "text-blue-500",
          )}
        >
          写作资料库
        </Link>

        {/* Practice link */}
        <Link
          href="/writing/practice"
          className={cn(
            "flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
            pathname === "/writing/practice"
              ? "bg-orange-50 text-orange-600"
              : "text-orange-600 hover:bg-orange-50 hover:text-orange-700",
          )}
        >
          <Timer size={14} weight={pathname === "/writing/practice" ? "fill" : "regular"} />
          <span>计时写作练习</span>
        </Link>

        {sidebarLinks.map((group) => (
          <div key={group.group}>
            <div className="flex items-center gap-1.5 mb-2">
              <group.icon size={14} weight="duotone" className="text-slate-400" />
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                {group.group}
              </p>
            </div>
            <ul className="space-y-0.5">
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm transition-colors",
                      pathname === item.href
                        ? "bg-blue-50 text-blue-600 font-medium"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                    )}
                  >
                    <item.icon size={14} weight={pathname === item.href ? "fill" : "regular"} />
                    <span className="truncate">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
