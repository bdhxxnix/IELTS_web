import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, CalendarCheck, Clock, Target, Lightning } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "学习计划 — 写作备考",
  description: "IELTS 写作学习计划 — 8周强化、12周标准、4周冲刺方案 + 每日写作流程。",
};

export default function StudyPlanPage() {
  return (
    <div>
      <Link href="/writing" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回写作资料库
      </Link>
      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-600"><CalendarCheck size={22} weight="duotone" /></div>
        <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">学习计划</h1>
      </div>
      <p className="text-sm text-slate-500 text-chinese">选择适合你时间线和当前水平的学习计划。坚持比强度更重要——每天写一篇 &gt; 每周日写八篇。</p>

      {/* Three plans */}
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {/* 8-week */}
        <ScrollReveal delay={0}>
          <Card padding="lg" className="h-full border-t-4 border-t-blue-400">
            <div className="flex items-center gap-2 mb-3">
              <Target size={20} weight="duotone" className="text-blue-500" />
              <h2 className="text-lg font-semibold text-slate-900">8 周强化计划</h2>
            </div>
            <p className="text-sm text-slate-500 text-chinese mb-4">Band 6-6.5 → Band 7.5-8</p>
            <div className="space-y-2 text-sm text-slate-600 text-chinese">
              <p><strong>Week 1:</strong> 基础——理解评分标准 + 首篇 T1/T2 练习</p>
              <p><strong>Week 2:</strong> T1 精通——7 种图表类型全覆盖</p>
              <p><strong>Week 3:</strong> T2 题型——每周 5 篇，覆盖所有题型</p>
              <p><strong>Week 4:</strong> 语法强化——复杂结构、连贯、衔接</p>
              <p><strong>Week 5:</strong> 话题覆盖——环境、政府、健康、犯罪、经济</p>
              <p><strong>Week 6:</strong> 考官视角——分析考官评语，模拟自我评估</p>
              <p><strong>Week 7:</strong> 速度训练——每天 1 篇完整计时测试</p>
              <p><strong>Week 8:</strong> 精炼——针对性修补剩余弱点</p>
            </div>
          </Card>
        </ScrollReveal>

        {/* 12-week */}
        <ScrollReveal delay={0.1}>
          <Card padding="lg" className="h-full border-t-4 border-t-amber-400">
            <div className="flex items-center gap-2 mb-3">
              <Clock size={20} weight="duotone" className="text-amber-500" />
              <h2 className="text-lg font-semibold text-slate-900">12 周标准计划</h2>
            </div>
            <p className="text-sm text-slate-500 text-chinese mb-4">Band 5.5-6 → Band 7-7.5</p>
            <div className="space-y-2 text-sm text-slate-600 text-chinese">
              <p><strong>Weeks 1-2:</strong> 延长的基础期——基础语法和词汇建设</p>
              <p><strong>Weeks 3-4:</strong> T1 深度练习——每种图表类型写两篇</p>
              <p><strong>Weeks 5-6:</strong> T2 题型——每类题型两篇</p>
              <p><strong>Weeks 7-8:</strong> 语法 + 衔接 + 词汇强化</p>
              <p><strong>Weeks 9-10:</strong> 全覆盖话题——词汇库每个话题一篇</p>
              <p><strong>Weeks 11-12:</strong> 速度训练 + 精炼</p>
            </div>
          </Card>
        </ScrollReveal>

        {/* 4-week */}
        <ScrollReveal delay={0.2}>
          <Card padding="lg" className="h-full border-t-4 border-t-green-400">
            <div className="flex items-center gap-2 mb-3">
              <Lightning size={20} weight="duotone" className="text-green-500" />
              <h2 className="text-lg font-semibold text-slate-900">4 周冲刺计划</h2>
            </div>
            <p className="text-sm text-slate-500 text-chinese mb-4">Band 7-7.5 → Band 8+</p>
            <div className="space-y-2 text-sm text-slate-600 text-chinese">
              <p><strong>Week 1:</strong> 识别最弱维度，全力攻击那一个标准</p>
              <p><strong>Week 2:</strong> 复杂化——倒装、强调句、名词化、分词从句</p>
              <p><strong>Week 3:</strong> 细微差别——模糊限制语、让步论证、词汇精确</p>
              <p><strong>Week 4:</strong> 速度 + 一致性——每天 1 次完整计时测试</p>
            </div>
          </Card>
        </ScrollReveal>
      </div>

      {/* Daily routine */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">每日写作流程 (30-45 分钟)</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-4">
          {[
            { time: "5 分钟", title: "复习", desc: "复习知识库的一个部分（轮流：词汇、语法、短语库、考官评语）" },
            { time: "20-25 分钟", title: "写作", desc: "写一篇练习（T1 和 T2 每天交替）" },
            { time: "10 分钟", title: "自我评估", desc: "用检查清单和评分标准自我评估" },
            { time: "5 分钟", title: "错误日志", desc: "在个人错误日志中记录错误" },
          ].map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 0.1}>
              <Card padding="md" className="text-center">
                <p className="text-2xl font-bold text-blue-500">{s.time}</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">{s.title}</p>
                <p className="mt-1 text-xs text-slate-500 text-chinese">{s.desc}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Principle */}
      <div className="mt-12 rounded-2xl border border-blue-200 bg-blue-50/50 p-6">
        <h3 className="text-base font-semibold text-slate-900">核心原则</h3>
        <p className="mt-2 text-sm text-slate-600 text-chinese">
          坚持比强度重要。每天写 1 篇 &gt; 每周日写 8 篇。
          在错误日志中跟踪错误。当相同的错误出现三次时，它就是一个模式——要刻意针对性修正。
        </p>
      </div>
    </div>
  );
}
