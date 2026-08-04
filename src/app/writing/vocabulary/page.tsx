import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, BookOpen, Lightbulb } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "词汇数据库 — 写作备考",
  description: "IELTS 写作词汇数据库 — 按话题组织的学术词汇、搭配、同义词和范例用法。",
};

const topics = [
  { name: "教育 Education", words: "curriculum, pedagogy, tertiary, vocational, literacy, rote learning, critical thinking", collocations: "deliver a curriculum, foster creativity, acquire skills, lifelong learning" },
  { name: "科技 Technology", words: "automation, AI, innovation, digital divide, disruptive, ubiquitous, algorithm", collocations: "harness technology, bridge the digital divide, foster innovation, displace workers" },
  { name: "环境 Environment", words: "sustainability, biodiversity, emissions, deforestation, renewable, conservation, degradation", collocations: "emit greenhouse gases, deplete resources, accelerate climate change, phase out fossil fuels" },
  { name: "政府 Government", words: "policy, legislation, regulation, subsidy, infrastructure, public expenditure, governance", collocations: "implement policies, allocate resources, impose regulations, provide subsidies" },
  { name: "健康 Health", words: "obesity, sedentary, chronic, preventative, mental well-being, healthcare system", collocations: "pose a health risk, promote well-being, curb the spread, take a toll on health" },
  { name: "犯罪 Crime", words: "deterrent, rehabilitation, recidivism, incarceration, community service, offender", collocations: "commit an offence, impose a sentence, deter crime, reintegrate into society" },
  { name: "经济 Economy", words: "GDP, inflation, inequality, prosperity, recession, workforce, consumer spending", collocations: "stimulate growth, bridge the gap, create jobs, boost productivity" },
  { name: "工作 Work", words: "automation, gig economy, work-life balance, upskilling, remote work, burnout", collocations: "displace workers, strike a balance, acquire transferable skills, foster collaboration" },
];

const academicStyle = [
  { avoid: "a lot of", use: "a considerable amount of / substantial" },
  { avoid: "kids", use: "children / youngsters / the young" },
  { avoid: "stuff / things", use: "matters / issues / phenomena / aspects" },
  { avoid: "big / huge", use: "substantial / considerable / significant / major" },
  { avoid: "get", use: "obtain / acquire / receive / gain / achieve" },
  { avoid: "really / very", use: "extremely / highly / considerably / profoundly" },
  { avoid: "good / bad", use: "beneficial / advantageous / detrimental / adverse" },
  { avoid: "show", use: "demonstrate / illustrate / indicate / reveal / suggest" },
];

export default function VocabularyPage() {
  return (
    <div>
      <Link href="/writing" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回写作资料库
      </Link>
      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-600"><BookOpen size={22} weight="duotone" /></div>
        <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">词汇数据库</h1>
      </div>
      <p className="text-sm text-slate-500 text-chinese">按雅思话题组织的学术词汇。不要只收集单词——收集<strong>搭配</strong>和<strong>使用语境</strong>。</p>

      {/* Topics */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {topics.map((t, i) => (
          <ScrollReveal key={t.name} delay={i * 0.06}>
            <Card padding="lg">
              <h3 className="text-lg font-semibold text-slate-900">{t.name}</h3>
              <div className="mt-3">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">核心词汇</p>
                <p className="text-sm text-slate-600 font-mono leading-relaxed">{t.words}</p>
              </div>
              <div className="mt-3">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">搭配</p>
                <p className="text-sm text-slate-600 leading-relaxed text-chinese">{t.collocations}</p>
              </div>
            </Card>
          </ScrollReveal>
        ))}
      </div>

      {/* Academic Style */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">学术风格对照表</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-2 px-3 text-xs font-semibold text-red-500 uppercase">避免（非正式）</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-green-600 uppercase">使用（学术）</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {academicStyle.map((a) => (
                <tr key={a.avoid}>
                  <td className="py-2 px-3 text-slate-500">{a.avoid}</td>
                  <td className="py-2 px-3 text-slate-700 font-medium">{a.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-12 rounded-2xl border border-blue-200 bg-blue-50/50 p-6">
        <div className="flex gap-3">
          <Lightbulb size={22} weight="duotone" className="text-blue-500 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-semibold text-slate-900">词汇学习原则</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-600 text-chinese">
              <li>1. <strong>学搭配，不学单词。</strong>'commit a crime' 不是 'do a crime'；'a sharp rise' 不是 'a strong rise'</li>
              <li>2. <strong>了解同义词的细微差别。</strong>'wealthy'（财务状况）、'affluent'（生活方式）、'prosperous'（社会/经济）各有适用语境</li>
              <li>3. <strong>精确优于野心。</strong>准确的 'reduce traffic' 胜过不准确的 'ameliorate the transportation congestion situation'</li>
              <li>4. <strong>在语境中学习。</strong>通过阅读官方范文和使用范例来吸收词汇，而非背单词表</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
