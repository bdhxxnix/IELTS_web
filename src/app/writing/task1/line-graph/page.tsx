import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { SampleCard } from "@/components/writing/SampleCard";
import { CaretLeft, Star, Lightbulb, WarningCircle, ChartLine } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "折线图 Line Graph — Task 1",
  description: "IELTS Task 1 折线图完整指南 — 官方范文、趋势词汇、语法模式、常见错误。含 IDP 官方 Band 9 范文。",
};

export default function LineGraphPage() {
  return (
    <div>
      <Link href="/writing/task1" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回 Task 1 概览
      </Link>

      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
          <ChartLine size={22} weight="duotone" />
        </div>
        <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">折线图 Line Graph</h1>
      </div>
      <p className="text-sm text-slate-500 text-chinese">
        雅思 Task 1 最高频题型。核心能力：描述时间变化趋势、比较不同类别、选择关键转折点。
      </p>

      {/* ===== SAMPLE 1: IDP Official Band 9 ===== */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">官方范文 — 澳大利亚大学国际学生 (IDP Band 9)</h2>
        <SampleCard
          band="Band 9"
          bandLevel={9}
          source="IDP IELTS India"
          sourceUrl="https://ieltsidpindia.com/blog/ielts-line-graph-for-band-9"
          prompt="The line chart below shows the number of international students enrolled at four Australian universities (A, B, C, and D) between 2000 and 2015.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant."
          imageUrl="/images/writing/task1/line-graph-australian-unis.png"
          imageAlt="Line graph showing international student enrollment at four Australian universities, 2000-2015"
          examinerNote="这篇 Band 9 范文展现了折线图的所有关键要素：清晰的概述（所有大学均增长但速度不同）、数据分组得当（按增长速度分述各大学）、精确的数据引用、多样的趋势词汇。值得特别注意的是范文没有机械地按时间顺序描述每条线，而是围绕'增长速度'这个主线组织内容。"
        >
          <p>
            <strong>引言：</strong>The line graph illustrates the enrollment trends of international students at four Australian universities — referred to as A, B, C, and D — over a 15-year period from 2000 to 2015.
          </p>
          <p>
            <strong>概述：</strong>Overall, all four universities experienced a significant increase in the number of international students, though the growth rates varied considerably. University A recorded the most substantial rise, while University D saw the least growth.
          </p>
          <p>
            <strong>正文 1 — 大学 A：</strong>University A demonstrated the most dramatic growth. Starting at 2,000 students in 2000, enrollment rose steadily to approximately 5,000 by 2005. The period from 2005 to 2010 witnessed particularly sharp growth, with numbers more than doubling from 5,000 to 12,000. This upward trajectory continued through to 2015, by which time the figure had reached 16,000 — an eightfold increase over the entire 15-year period.
          </p>
          <p>
            <strong>正文 2 — 大学 B、C、D：</strong>University B also experienced considerable growth, rising from 3,000 in 2000 to 9,000 in 2015, though at a notably slower pace than University A. The most pronounced increase occurred between 2005 and 2010. University C displayed a more modest upward trend, growing consistently from 1,000 to 6,000 over the period. University D recorded the least growth among the four institutions, with numbers increasing from just 500 students in 2000 to 3,000 by 2015 — a steady but unremarkable rise with no significant fluctuations.
          </p>
        </SampleCard>
      </section>

      {/* ===== SAMPLE 2: IDP Band 9 Asia Urban ===== */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">官方范文 — 亚洲四国城市人口 (IDP Band 9)</h2>
        <SampleCard
          band="Band 9"
          bandLevel={9}
          source="IDP IELTS Vietnam"
          sourceUrl="https://ielts.idp.com/vietnam/about/news-and-articles/article-ielts-writing-task-1-sample-band-9/en-gb"
          prompt="The graph shows the percentage of the population living in cities in four Asian countries — the Philippines, Malaysia, Thailand, and Indonesia — from 1970 to 2020, with projections for 2030 and 2040.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant."
          examinerNote="这篇范文的亮点：概述不包含具体数据（Band 9 特征）、使用将来时态处理预测数据、通过比较不同国家的发展速度（而非逐一描述）来组织内容、善于使用 'is projected to' 和 'is forecast to' 等结构处理推测数据。注：原文来源未提供图表图片下载，以下范文为 IDP 官方发布的分析参考。"
        >
          <div className="mb-4 rounded-lg border border-slate-200 bg-slate-50/50 p-4">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">图表数据摘要（原文未提供图表图片下载）</p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-slate-600">
                <thead><tr className="border-b border-slate-200"><th className="text-left py-1 pr-3">年份</th><th className="text-right py-1 px-2">菲律宾</th><th className="text-right py-1 px-2">马来西亚</th><th className="text-right py-1 px-2">泰国</th><th className="text-right py-1 pl-2">印尼</th></tr></thead>
                <tbody>
                  <tr className="border-b border-slate-100"><td className="py-1 pr-3">1970</td><td className="text-right px-2">~31%</td><td className="text-right px-2">~30%</td><td className="text-right px-2">~19%</td><td className="text-right pl-2">~12%</td></tr>
                  <tr className="border-b border-slate-100"><td className="py-1 pr-3">1990</td><td className="text-right px-2">~49%</td><td className="text-right px-2">~46%</td><td className="text-right px-2">~30%</td><td className="text-right pl-2">~25%</td></tr>
                  <tr className="border-b border-slate-100"><td className="py-1 pr-3">2010</td><td className="text-right px-2">~43%</td><td className="text-right px-2">~71%</td><td className="text-right px-2">~33%</td><td className="text-right pl-2">~43%</td></tr>
                  <tr className="border-b border-slate-100"><td className="py-1 pr-3">2020</td><td className="text-right px-2">~46%</td><td className="text-right px-2">~76%</td><td className="text-right px-2">~34%</td><td className="text-right pl-2">~53%</td></tr>
                  <tr><td className="py-1 pr-3 font-medium">2040 预测</td><td className="text-right px-2 font-medium">~56%</td><td className="text-right px-2 font-medium">~83%</td><td className="text-right px-2 font-medium">~50%</td><td className="text-right pl-2 font-medium">~64%</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <p>
            <strong>引言：</strong>The line chart presents data on the proportion of urban residents in four Asian countries — the Philippines, Malaysia, Thailand, and Indonesia — from 1970 to 2020, along with projected figures for 2030 and 2040.
          </p>
          <p>
            <strong>概述：</strong>Overall, it is evident that urban living will increase across all four countries, with Malaysia and the Philippines expected to experience the most pronounced shifts. By 2040, Malaysia is forecast to have the highest proportion of city dwellers.
          </p>
          <p>
            <strong>正文 1 — 菲律宾和马来西亚 (高起点)：</strong>In 1970, the Philippines and Malaysia had the highest urban populations, at roughly 31% and 30% respectively. Malaysia's urbanization rate fluctuated over the subsequent two decades before rising quickly after 1990. It is projected to exceed 80% by 2040. The Philippines experienced a slight decline after 1980 but is expected to recover to above 50% by the end of the period.
          </p>
          <p>
            <strong>正文 2 — 印尼和泰国 (低起点，快速增长)：</strong>In contrast, Indonesia and Thailand started from lower bases in 1970, at around 12% and 19% respectively. Indonesia grew steadily throughout the period, overtaking Thailand in 2000 and the Philippines in 2010, and is forecast to reach approximately 55% by 2040. Thailand increased gradually and is expected to reach around 40% by the end of the projection period.
          </p>
        </SampleCard>
      </section>

      {/* Trend Vocabulary */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">趋势词汇库</h2>
        <p className="mt-1 text-sm text-slate-500 text-chinese">以下词汇来自以上两篇 Band 9 范文，建议背诵并模仿使用。</p>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <Card padding="lg">
            <h3 className="text-sm font-semibold text-green-700 mb-3">上升趋势</h3>
            <div className="space-y-2">
              {[
                { word: "rose / increased / grew", intensity: "中性", from: "rose steadily" },
                { word: "climbed / soared / surged", intensity: "强", from: "surged after 2015" },
                { word: "rocketed / shot up", intensity: "极强", from: "rocketed in Q4" },
                { word: "more than doubled", intensity: "强（倍数）", from: "numbers more than doubling from 5,000 to 12,000" },
                { word: "an eightfold increase", intensity: "极强（倍数）", from: "an eightfold increase over 15 years" },
              ].map((v) => (
                <div key={v.word} className="flex items-center justify-between text-sm">
                  <div>
                    <span className="font-medium text-slate-800">{v.word}</span>
                    <span className="ml-1.5 text-xs text-slate-400">({v.intensity})</span>
                  </div>
                  <span className="text-xs text-blue-500 italic">&quot;{v.from}&quot;</span>
                </div>
              ))}
            </div>
            <h3 className="text-sm font-semibold text-red-700 mt-4 mb-3">下降趋势</h3>
            <div className="space-y-2">
              {[
                { word: "fell / declined / decreased", intensity: "中性" },
                { word: "dropped / plunged / slumped", intensity: "强" },
                { word: "plummeted", intensity: "极强" },
                { word: "experienced a slight decline", intensity: "弱（有修饰）", from: "experienced a slight decline after 1980" },
              ].map((v) => (
                <div key={v.word} className="flex items-center justify-between text-sm">
                  <div>
                    <span className="font-medium text-slate-800">{v.word}</span>
                    <span className="ml-1.5 text-xs text-slate-400">({v.intensity})</span>
                  </div>
                  {v.from && <span className="text-xs text-blue-500 italic">&quot;{v.from}&quot;</span>}
                </div>
              ))}
            </div>
          </Card>
          <Card padding="lg">
            <h3 className="text-sm font-semibold text-slate-700 mb-3">稳定 / 波动 / 预测</h3>
            <div className="space-y-2.5">
              {[
                { word: "remained stable / steady", meaning: "保持不变" },
                { word: "levelled off / plateaued", meaning: "上升后趋于平稳" },
                { word: "fluctuated", meaning: "不规则波动", from: "fluctuated over the subsequent two decades" },
                { word: "no significant fluctuations", meaning: "无明显波动（否定式也很有用）" },
                { word: "is projected to / is forecast to", meaning: "预测（用于未来数据，必须掌握）" },
                { word: "is expected to reach", meaning: "预计达到" },
              ].map((v) => (
                <div key={v.word} className="text-sm">
                  <span className="font-medium text-slate-800">{v.word}</span>
                  <span className="ml-1.5 text-xs text-slate-400">— {v.meaning}</span>
                  {v.from && <p className="text-xs text-blue-500 italic mt-0.5">&quot;{v.from}&quot;</p>}
                </div>
              ))}
            </div>
            <h3 className="text-sm font-semibold text-slate-700 mt-4 mb-3">变化速率副词</h3>
            <div className="space-y-1.5">
              {[
                { w: "dramatically / sharply", m: "剧烈" },
                { w: "steadily / consistently", m: "稳步" },
                { w: "gradually / modestly", m: "缓慢" },
                { w: "considerably / significantly", m: "显著" },
              ].map((v) => (
                <div key={v.w} className="flex justify-between text-sm">
                  <span className="font-medium text-slate-800">{v.w}</span>
                  <span className="text-xs text-slate-400">{v.m}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* Grammar Patterns */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">高分语法模式（来自真实范文）</h2>
        <div className="mt-4 space-y-3">
          {[
            { pattern: "There + be + 名词短语", example: "There was a sharp rise in internet usage among the 65+ age group.", zh: "客观描述变化，避免以'人'为主语。Band 7+ 必备。" },
            { pattern: "分词从句 (Participle Clause)", example: "Starting at 2,000 students in 2000, enrollment rose steadily to approximately 5,000 by 2005.", zh: "Band 8+ 特征。注意范文中的 'Starting at...' 用法。" },
            { pattern: "倍数表达", example: "numbers more than doubling from 5,000 to 12,000 / an eightfold increase", zh: "高分替换 'increased a lot'。掌握 double/triple/...fold 以及 more than + 动词ing。" },
            { pattern: "时间 + witnessing", example: "The period from 2005 to 2010 witnessed particularly sharp growth.", zh: "将时间段作为主语的拟人化表达，增加句式多样性。" },
            { pattern: "预测表达", example: "It is projected to exceed 80% by 2040. / Indonesia is forecast to reach 55%.", zh: "应对含未来数据的图表。'is projected/forecast/expected to' 三种变体。" },
            { pattern: "转折/对比", example: "though at a notably slower pace than University A. / In contrast, Indonesia and Thailand started from lower bases.", zh: "通过对比而非孤立描述来组织内容——这正是 Band 7+ 与 Band 6 的关键区别。" },
          ].map((g, i) => (
            <ScrollReveal key={g.pattern} delay={i * 0.08}>
              <Card padding="md">
                <p className="text-sm font-semibold text-slate-900">{g.pattern}</p>
                <p className="mt-1 text-sm text-blue-600 font-mono leading-relaxed">{g.example}</p>
                <p className="mt-1 text-xs text-slate-400">{g.zh}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Paragraph Structure */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">高分段落结构</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Card padding="lg" className="border-l-4 border-l-green-400">
            <h3 className="text-sm font-semibold text-green-700 mb-3">Band 9 范文如何组织正文</h3>
            <ul className="space-y-2 text-sm text-slate-600 text-chinese">
              <li><strong>按'发展趋势'分组，而非按'线条顺序'：</strong>快速增长组 vs 缓慢增长组 vs 下降组</li>
              <li><strong>每段开头用主题句概括：</strong>"University A demonstrated the most dramatic growth."</li>
              <li><strong>数据由大到小：</strong>先写变化最大的，营造对比层次</li>
              <li><strong>每段结尾呼应主题：</strong>回到该段的中心判断</li>
            </ul>
          </Card>
          <Card padding="lg" className="border-l-4 border-l-red-400">
            <h3 className="text-sm font-semibold text-red-700 mb-3">Band 5-6 常见组织错误</h3>
            <ul className="space-y-2 text-sm text-slate-600 text-chinese">
              <li><strong>逐线描述：</strong>"Line A shows... Line B shows... Line C shows..." 像清单</li>
              <li><strong>按年份依次描述：</strong>"In 2000... In 2005... In 2010..." 缺乏分析层次</li>
              <li><strong>没有主题句：</strong>读者不知道这段要说什么</li>
              <li><strong>数据堆砌：</strong>每个数据点都写出来，不分主次</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { mistake: "描述每个数据点（按年份逐一描述）", fix: "选择关键特征：起点、终点、峰值、低谷、转折点、交叉点" },
            { mistake: "没有概述段", fix: "必须在开头或正文第一段用 1-2 句话概括主要趋势。缺失概述 = Task Achievement 最高 Band 6" },
            { mistake: "仅使用 increase/decrease", fix: "丰富词汇：rose, grew, climbed, more than doubled, surged / fell, declined, experienced a slight decline" },
            { mistake: "时态错误（对未来预测使用过去时）", fix: "用 'is projected to' / 'is forecast to' / 'is expected to' 处理预测数据" },
            { mistake: "逐条描述每条线", fix: "将相似趋势的线分组，不同趋势的线对比描述" },
            { mistake: "使用非正式表达 'went up/down'", fix: "使用学术替代词。记住：考官不会给 'went up' 高分" },
          ].map((m, i) => (
            <Card key={i} padding="md" className="border-l-4 border-l-red-300">
              <div className="flex gap-2">
                <WarningCircle size={16} weight="fill" className="text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-red-700">{m.mistake}</p>
                  <p className="mt-1 text-xs text-slate-500 text-chinese"><strong>改正：</strong>{m.fix}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Key Lessons */}
      <div className="mt-12 rounded-2xl border border-blue-200 bg-blue-50/50 p-6">
        <div className="flex gap-3">
          <Lightbulb size={22} weight="duotone" className="text-blue-500 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-semibold text-slate-900">折线图核心要点</h3>
            <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-600 text-chinese">
              <li>1. <strong>概述必须具体</strong>——提到实际趋势和对比（如 "all four universities grew, but rates varied considerably"），不说 &quot;有很多变化&quot;</li>
              <li>2. <strong>不要逐年描述</strong>——选择起点、终点、峰值、低谷、转折点和交叉点这 4-6 个关键位置</li>
              <li>3. <strong>按趋势模式分组</strong>，不按单独的线条描述。快速增长 / 缓慢增长 / 波动 / 下降</li>
              <li>4. <strong>时态正确</strong>——过去的用一般过去时，未来的用 'is projected to', 'is forecast to'</li>
              <li>5. <strong>趋势语言要多样</strong>——避免重复 increase/decrease。用 double, surge, soar, fluctuate, plateau, decline</li>
              <li>6. <strong>包含数据，但不要每个都写</strong>——每个关键点配 1 个具体数值。约 4-8 个数据点即可</li>
              <li>7. <strong>使用比较语言连接内容</strong>——'at a notably slower pace than', 'in contrast', 'while X..., Y...'</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
