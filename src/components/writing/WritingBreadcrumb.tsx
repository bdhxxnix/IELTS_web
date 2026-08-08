"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CaretRight, House } from "@phosphor-icons/react/dist/ssr";

const pathLabels: Record<string, string> = {
  writing: "写作备考",
  task1: "Task 1 图表作文",
  task2: "Task 2 议论文",
  vocabulary: "词汇数据库",
  grammar: "语法库",
  phrases: "短语库",
  templates: "写作模板",
  "examiner-comments": "考官点评",
  "common-mistakes": "常见错误",
  checklists: "检查清单",
  "study-plan": "学习计划",
  practice: "计时练习",
  "line-graph": "折线图",
  "bar-chart": "柱状图",
  "pie-chart": "饼图",
  table: "表格",
  process: "流程图",
  map: "地图",
  "mixed-charts": "混合图",
  opinion: "观点型",
  discussion: "讨论型",
  "advantages-disadvantages": "优劣势型",
  "problems-solutions": "问题解决型",
  "two-part": "双问题型",
  outweigh: "权衡型",
  "positive-negative": "正负面型",
};

export function WritingBreadcrumb() {
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);

  const crumbs: { href: string; label: string }[] = [];
  let currentPath = "";
  for (const seg of segments) {
    currentPath += "/" + seg;
    const label = pathLabels[seg];
    if (label) {
      crumbs.push({ href: currentPath, label });
    }
  }

  // Only show on sub-pages (2+ levels deep in writing)
  if (crumbs.length <= 1) return null;

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 py-3 text-sm">
      <Link
        href="/"
        className="flex items-center gap-1 text-slate-400 hover:text-blue-500 transition-colors"
      >
        <House size={13} weight="duotone" />
        <span className="hidden sm:inline">首页</span>
      </Link>

      {crumbs.map((crumb, i) => (
        <span key={crumb.href} className="flex items-center gap-1.5">
          <CaretRight size={10} weight="bold" className="text-slate-300 flex-shrink-0" />
          {i === crumbs.length - 1 ? (
            <span className="font-medium text-slate-700">{crumb.label}</span>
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
