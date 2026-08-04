import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, Star, Lightbulb, WarningCircle } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "双问题型 Two-Part — Task 2",
  description: "IELTS Task 2 双问题型作文完整指南 — 回答两个问题、平衡处理。含官方 Band 8.0 范文。",
};

export default function TwoPartPage() {
  return (
    <div>
      <Link href="/writing/task2" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回 Task 2 概览
      </Link>
      <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">双问题型 Two-Part</h1>
      <p className="mt-2 text-sm text-slate-500 text-chinese">
        关键词：两个明确的问题（如 &quot;Why is this happening? What can be done?&quot;）
      </p>

      {/* Sample */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">范文分析 — 儿童体力活动减少</h2>
        <Card padding="lg" className="mt-4">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700 mb-3">
            <Star size={12} weight="fill" /> Band 8.0
          </span>
          <p className="text-sm text-slate-600 text-chinese">
            <strong>问题 1：</strong>儿童体力活动减少的原因是什么？
            <strong>问题 2：</strong>如何扭转这一趋势？
          </p>
          <div className="mt-4 space-y-3">
            {[
              { part: "正文 1 — 回答 Q1（原因）", content: "原因1：数字技术主导了休闲时间——屏幕替代了户外活动（数据：现代儿童户外活动时间不到三十年前的一半）。原因2：家长对交通、陌生人等风险的焦虑大幅减少了儿童在无监督下的户外玩耍自由。原因3：许多学校为提升学业表现减少了体育课时长。" },
              { part: "正文 2 — 回答 Q2（方案）", content: "学校层面：政府应规定每天至少一小时体育活动，将体育视为核心课程。城市规划层面：创建安全、可及的公共空间——公园、运动场、步行友好社区。家长层面：研究表明，父母示范积极生活方式的家庭中，孩子更可能主动运动。" },
            ].map((s) => (
              <div key={s.part} className="rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{s.part}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 text-chinese">{s.content}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Structure */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">结构模板</h2>
        <div className="mt-4 space-y-3">
          {[
            { part: "引言", content: "背景 + 转述两个问题 + 路线图：'本篇文章将首先审视[Q1主题]，然后提出[Q2主题]。'" },
            { part: "正文 1 — 回答问题 1", content: "主题句直接回应 Q1 → 论点1 + 解释 + 例子 → 论点2 + 解释 + 例子" },
            { part: "正文 2 — 回答问题 2", content: "主题句直接回应 Q2 → 论点1 + 解释 + 例子 → 论点2 + 解释 + 例子" },
            { part: "结论", content: "总结 Q1 的回应 → 总结 Q2 的回应 → （可选）连接两者的关系" },
          ].map((s) => (
            <ScrollReveal key={s.part}>
              <Card padding="md">
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{s.part}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 text-chinese">{s.content}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { mistake: "只回答了一个问题", fix: "仔细阅读题目——数问号的数量" },
            { mistake: "不平衡——70% 回答 Q1，30% 回答 Q2", fix: "写作前规划字数分配" },
            { mistake: "两个问题的答案混在一起", fix: "每个主体段集中回答一个问题" },
            { mistake: "结论中忘记连接两个问题", fix: "如果两个问题有关联，在结论中提及" },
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
