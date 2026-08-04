"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CaretRight, House, Pencil, ChartLine, BookOpen } from "@phosphor-icons/react/dist/ssr";

const pathLabels: Record<string, { label: string; icon: typeof House }> = {
  writing: { label: "写作备考", icon: Pencil },
  task1: { label: "Task 1 图表作文", icon: ChartLine },
  task2: { label: "Task 2 议论文", icon: Pencil },
  vocabulary: { label: "词汇数据库", icon: BookOpen },
  grammar: { label: "语法库", icon: BookOpen },
  phrases: { label: "短语库", icon: BookOpen },
  templates: { label: "写作模板", icon: BookOpen },
  "examiner-comments": { label: "考官点评", icon: BookOpen },
  "common-mistakes": { label: "常见错误", icon: BookOpen },
  checklists: { label: "检查清单", icon: BookOpen },
  "study-plan": { label: "学习计划", icon: BookOpen },
  "line-graph": { label: "折线图 Line Graph", icon: ChartLine },
  "bar-chart": { label: "柱状图 Bar Chart", icon: ChartLine },
  "pie-chart": { label: "饼图 Pie Chart", icon: ChartLine },
  table: { label: "表格 Table", icon: ChartLine },
  process: { label: "流程图 Process", icon: ChartLine },
  map: { label: "地图 Map", icon: ChartLine },
  "mixed-charts": { label: "混合图 Mixed Charts", icon: ChartLine },
  opinion: { label: "观点型 Opinion", icon: Pencil },
  discussion: { label: "讨论型 Discussion", icon: Pencil },
  "advantages-disadvantages": { label: "优劣势型", icon: Pencil },
  "problems-solutions": { label: "问题解决型", icon: Pencil },
  "two-part": { label: "双问题型 Two-Part", icon: Pencil },
  outweigh: { label: "权衡型 Outweigh", icon: Pencil },
  "positive-negative": { label: "正负面型", icon: Pencil },
};

export function WritingBreadcrumb() {
  const pathname = usePathname();

  // Don't show breadcrumb on the main writing hub — it's self-explanatory
  if (pathname === "/writing") return null;

  const segments = pathname.split("/").filter(Boolean);
  const crumbs = [{ href: "/", label: "首页", icon: House }];

  let currentPath = "";
  for (const seg of segments) {
    currentPath += "/" + seg;
    const info = pathLabels[seg];
    if (info) {
      crumbs.push({ href: currentPath, label: info.label, icon: info.icon });
    }
  }

  if (crumbs.length <= 1) return null;

  return (
    <nav className="flex items-center gap-1.5 text-sm mb-6 flex-wrap" aria-label="Breadcrumb">
      {crumbs.map((crumb, i) => (
        <span key={crumb.href} className="flex items-center gap-1.5">
          {i > 0 && (
            <CaretRight size={12} weight="bold" className="text-slate-300 flex-shrink-0" />
          )}
          {i === crumbs.length - 1 ? (
            <span className="flex items-center gap-1.5 font-medium text-slate-700">
              <crumb.icon size={14} weight="duotone" className="text-blue-400 flex-shrink-0" />
              {crumb.label}
            </span>
          ) : (
            <Link
              href={crumb.href}
              className="flex items-center gap-1.5 text-slate-400 hover:text-blue-500 transition-colors"
            >
              <crumb.icon size={14} weight="regular" className="flex-shrink-0" />
              <span className="hidden sm:inline">{crumb.label}</span>
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
