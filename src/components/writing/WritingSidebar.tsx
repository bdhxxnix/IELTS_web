"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LinkProgress } from "@/components/layout/LinkProgress";
import { CaretDown } from "@phosphor-icons/react/dist/csr/CaretDown";
import { ChartLine } from "@phosphor-icons/react/dist/csr/ChartLine";
import { ChartBar } from "@phosphor-icons/react/dist/csr/ChartBar";
import { ChartPie } from "@phosphor-icons/react/dist/csr/ChartPie";
import { Table } from "@phosphor-icons/react/dist/csr/Table";
import { Gear } from "@phosphor-icons/react/dist/csr/Gear";
import { MapTrifold } from "@phosphor-icons/react/dist/csr/MapTrifold";
import { ChartDonut } from "@phosphor-icons/react/dist/csr/ChartDonut";
import { Article } from "@phosphor-icons/react/dist/csr/Article";
import { ChatCircleDots } from "@phosphor-icons/react/dist/csr/ChatCircleDots";
import { Scales } from "@phosphor-icons/react/dist/csr/Scales";
import { Lightbulb } from "@phosphor-icons/react/dist/csr/Lightbulb";
import { Question } from "@phosphor-icons/react/dist/csr/Question";
import { ArrowsLeftRight } from "@phosphor-icons/react/dist/csr/ArrowsLeftRight";
import { TrendUp } from "@phosphor-icons/react/dist/csr/TrendUp";
import { BookOpen } from "@phosphor-icons/react/dist/csr/BookOpen";
import { GraduationCap } from "@phosphor-icons/react/dist/csr/GraduationCap";
import { Quotes } from "@phosphor-icons/react/dist/csr/Quotes";
import { ClipboardText } from "@phosphor-icons/react/dist/csr/ClipboardText";
import { WarningCircle } from "@phosphor-icons/react/dist/csr/WarningCircle";
import { CheckSquare } from "@phosphor-icons/react/dist/csr/CheckSquare";
import { CalendarCheck } from "@phosphor-icons/react/dist/csr/CalendarCheck";

const sidebarLinks = [
  {
    group: "Task 1 — 图表作文",
    items: [
      { href: "/writing/task1", label: "Task 1 概览", icon: Article },
      { href: "/writing/task1/line-graph", label: "折线图", icon: ChartLine },
      { href: "/writing/task1/bar-chart", label: "柱状图", icon: ChartBar },
      { href: "/writing/task1/pie-chart", label: "饼图", icon: ChartPie },
      { href: "/writing/task1/table", label: "表格", icon: Table },
      { href: "/writing/task1/process", label: "流程图", icon: Gear },
      { href: "/writing/task1/map", label: "地图", icon: MapTrifold },
      { href: "/writing/task1/mixed-charts", label: "混合图", icon: ChartDonut },
    ],
  },
  {
    group: "Task 2 — 议论文",
    items: [
      { href: "/writing/task2", label: "Task 2 概览", icon: Article },
      { href: "/writing/task2/opinion", label: "观点型", icon: Lightbulb },
      { href: "/writing/task2/discussion", label: "讨论型", icon: ChatCircleDots },
      { href: "/writing/task2/advantages-disadvantages", label: "优劣势型", icon: Scales },
      { href: "/writing/task2/problems-solutions", label: "问题解决型", icon: Question },
      { href: "/writing/task2/two-part", label: "双问题型", icon: ArrowsLeftRight },
      { href: "/writing/task2/outweigh", label: "权衡型", icon: TrendUp },
      { href: "/writing/task2/positive-negative", label: "正负面型", icon: Scales },
    ],
  },
  {
    group: "备考资源",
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

export function WritingSidebar({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const section = sidebarLinks.find(({ items }) => items.some(item => item.href === path));
  if (!section) return <>{children}</>;

  const links = (
    <nav aria-label={section.group}>
      {section.items.map(({ href, label, icon: Icon }) => (
        <Link key={href} href={href} className="nav-link"
          aria-current={path === href ? "page" : undefined}>
          <Icon size={18} aria-hidden="true" />
          {label}
          <LinkProgress />
        </Link>
      ))}
    </nav>
  );

  return (
    <div className="writing-library">
      <aside className="writing-sidebar">
        <div className="hidden lg:block">
          <h2>{section.group}</h2>
          {links}
        </div>
        <details key={path} className="lg:hidden">
          <summary>{section.group}<CaretDown size={18} aria-hidden="true" /></summary>
          {links}
        </details>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
