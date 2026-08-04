import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, Star, Lightbulb, WarningCircle, MapTrifold } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "地图 Map — Task 1",
  description: "IELTS Task 1 地图完整指南 — 空间描述、变化对比、方位表达。含官方 Band 8.0 范文。",
};

export default function MapPage() {
  return (
    <div>
      <Link href="/writing/task1" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回 Task 1 概览
      </Link>
      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600"><MapTrifold size={22} weight="duotone" /></div>
        <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">地图 Map</h1>
      </div>
      <p className="text-sm text-slate-500 text-chinese">核心能力：方位表达、变化描述（过去 vs 现在）、区域对区域的组织方式。</p>

      {/* Sample */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">范文分析 — 沿海小镇发展 (1990 vs 2020)</h2>
        <Card padding="lg" className="mt-4">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700 mb-3">
            <Star size={12} weight="fill" /> Band 8.0
          </span>
          <p className="text-sm leading-relaxed text-slate-600 text-chinese">
            概述指出小镇从小渔村转变为旅游目的地的巨大变化，主要发展集中在海岸线和北区。
          </p>
          <div className="mt-4 space-y-3">
            {[
              { part: "正文 1 — 北区", content: "最显著变化：面海的大型酒店综合体取代了原有的空地。毗邻处建起小码头。新公路连接北区与镇中心。" },
              { part: "正文 2 — 南区", content: "海边原有的鱼市场被拆除，被一排餐厅和咖啡馆取代。西南部住宅区扩张，新增数条街道。东南角林地保持不变。" },
            ].map((s) => (
              <div key={s.part} className="rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{s.part}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 text-chinese">{s.content}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Location Vocabulary */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">方位表达</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-2">基本方位</h3>
            <ul className="space-y-1.5 text-sm text-slate-600">
              <li><strong>to the north / south / east / west of</strong></li>
              <li><strong>in the north-eastern corner / section</strong></li>
              <li><strong>in the centre / heart of</strong></li>
              <li><strong>on the outskirts / edge of</strong></li>
            </ul>
          </Card>
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-900 mb-2">相对位置</h3>
            <ul className="space-y-1.5 text-sm text-slate-600">
              <li><strong>adjacent to / next to</strong> — 紧邻</li>
              <li><strong>opposite / facing</strong> — 对面</li>
              <li><strong>surrounded by / flanked by</strong> — 被包围</li>
              <li><strong>running alongside / parallel to</strong> — 平行延伸</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* Change Vocabulary */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">变化描述动词</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            { group: "新建", verbs: "was constructed / built / erected / established" },
            { group: "拆除", verbs: "was demolished / torn down / removed / cleared" },
            { group: "替换", verbs: "was replaced by / gave way to / was converted into" },
            { group: "扩张", verbs: "was expanded / extended / enlarged" },
            { group: "搬迁", verbs: "was relocated to / moved to" },
            { group: "未变", verbs: "remained / was unchanged / was preserved" },
          ].map((v) => (
            <Card key={v.group} padding="md">
              <p className="text-xs font-semibold text-blue-600 uppercase mb-1">{v.group}</p>
              <p className="text-sm text-slate-600 font-mono">{v.verbs}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { mistake: "用 'at the top of the map'", fix: "应描述实际地点，非地图本身：'in the northern part of the area'" },
            { mistake: "只描述新特征", fix: "同样描述什么被移除、什么新增、什么保持不变" },
            { mistake: "没有空间组织逻辑", fix: "选一个方向（北→南、顺时针）并保持一致" },
            { mistake: "描述 '之前' 的状态用错时态", fix: "用过去完成时：'where a farm had been / had once stood'" },
          ].map((m, i) => (
            <Card key={i} padding="md" className="border-l-4 border-l-red-300">
              <div className="flex gap-2">
                <WarningCircle size={16} weight="fill" className="text-red-400 flex-shrink-0 mt-0.5" />
                <div><p className="text-sm font-medium text-red-700">{m.mistake}</p><p className="mt-1 text-xs text-slate-500 text-chinese"><strong>改正：</strong>{m.fix}</p></div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
