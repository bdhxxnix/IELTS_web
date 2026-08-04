"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CaretRight, House, Pencil, ChartLine, BookOpen } from "@phosphor-icons/react/dist/ssr";

const pathLabels: Record<string, { label: string }> = {
  writing: { label: "写作备考" },
  task1: { label: "Task 1 图表作文" },
  task2: { label: "Task 2 议论文" },
  vocabulary: { label: "词汇数据库" },
  grammar: { label: "语法库" },
  phrases: { label: "短语库" },
  templates: { label: "写作模板" },
  "examiner-comments": { label: "考官点评" },
  "common-mistakes": { label: "常见错误" },
  checklists: { label: "检查清单" },
  "study-plan": { label: "学习计划" },
  "line-graph": { label: "折线图 Line Graph" },
  "bar-chart": { label: "柱状图 Bar Chart" },
  "pie-chart": { label: "饼图 Pie Chart" },
  table: { label: "表格 Table" },
  process: { label: "流程图 Process" },
  map: { label: "地图 Map" },
  "mixed-charts": { label: "混合图 Mixed Charts" },
  opinion: { label: "观点型 Opinion" },
  discussion: { label: "讨论型 Discussion" },
  "advantages-disadvantages": { label: "优劣势型" },
  "problems-solutions": { label: "问题解决型" },
  "two-part": { label: "双问题型 Two-Part" },
  outweigh: { label: "权衡型 Outweigh" },
  "positive-negative": { label: "正负面型" },
};

export function WritingBreadcrumb() {
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);

  // Build breadcrumb items
  const crumbs: { href: string; label: string }[] = [];
  let currentPath = "";
  for (const seg of segments) {
    currentPath += "/" + seg;
    const info = pathLabels[seg];
    if (info) {
      crumbs.push({ href: currentPath, label: info.label });
    }
  }

  // Don't show if only one item (on the hub page with just "写作备考") or empty
  if (crumbs.length <= 1) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-6 flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm shadow-sm"
    >
      <Link
        href="/"
        className="flex items-center gap-1 text-slate-400 hover:text-blue-500 transition-colors"
      >
        <House size={14} weight="duotone" />
        <span className="hidden sm:inline">首页</span>
      </Link>

      {crumbs.map((crumb, i) => (
        <span key={crumb.href} className="flex items-center gap-1.5">
          <CaretRight size={12} weight="bold" className="text-slate-300 flex-shrink-0" />
          {i === crumbs.length - 1 ? (
            <span className="font-medium text-slate-800">{crumb.label}</span>
          ) : (
            <Link
              href={crumb.href}
              className="text-slate-400 hover:text-blue-500 transition-colors"
            >
              {crumb.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
