import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, Star, Lightbulb, WarningCircle } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "观点型 Opinion — Task 2",
  description: "IELTS Task 2 观点型作文完整指南 — 范文分析、论证结构、高分表达。含官方 Band 8.5+ 范文。",
};

export default function OpinionPage() {
  return (
    <div>
      <Link href="/writing/task2" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回 Task 2 概览
      </Link>

      <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">观点型 Opinion</h1>
      <p className="mt-2 text-sm text-slate-500 text-chinese">
        关键词：&quot;To what extent do you agree or disagree?&quot; · &quot;Do you agree or disagree?&quot; · &quot;What is your opinion?&quot;
      </p>
      <p className="mt-1 text-sm text-slate-500 text-chinese">
        核心要求：明确立场，全文一贯辩护。可以是有保留的同意/不同意（'I largely agree, but...'），但不能模棱两可。
      </p>

      {/* Sample */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">官方范文分析 — 科技与面对面交流</h2>
        <Card padding="lg" className="mt-4">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700 mb-3">
            <Star size={12} weight="fill" /> Band 8.5
          </span>
          <p className="text-sm text-slate-600 text-chinese">
            <strong>题目：</strong>有些人认为智能手机和社交媒体让人们面对面交流的能力下降了。你多大程度上同意或不同意？
          </p>
          <p className="mt-2 text-sm text-slate-600 text-chinese">
            <strong>论点立场：</strong>同意科技减少了面对面交流的<strong>频率</strong>，但不同意它削弱了交流<strong>能力</strong>。
          </p>

          <div className="mt-4 space-y-3">
            {[
              { part: "引言策略", content: "背景句建立话题（科技普及重塑日常生活）→ 转述题目 → 论点：'虽然科技确实改变了社交方式，但我基本不同意它削弱了我们面对面交流的根本能力；相反，它扩展了个人可用的社交技能储备。'" },
              { part: "正文 1 — 让步", content: "承认科技改变了交流模式：更少面对面接触，年轻人偏好数字交流，公共场所'在一起但各自看屏幕'的现象。但让步策略增加了论证的可信度。" },
              { part: "正文 2 — 主要论证", content: "将频率减少等同于能力下降是逻辑跳跃。人类社交认知具有韧性。线上交流活跃的人在面试、家庭聚会和工作协作中表现出完全合格的社交技能。科技培养了新的社交素养（阅读文本语气、管理数字群组动态、远距离维持关系），这些是对传统技能的补充而非替代。" },
              { part: "结论", content: "重申立场：接受科技改变了交流媒介并减少了频率，但不认为它根本性地损害了面对面交流的能力。社交大脑只是新增了数字竞争力，持续存在的现实世界社交技能表明'全面社交衰退'的担忧言过其实。" },
            ].map((s) => (
              <div key={s.part} className="rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{s.part}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 text-chinese">{s.content}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-green-200 bg-green-50/50 p-4">
              <p className="text-xs font-semibold text-green-700 uppercase mb-2">考官称赞</p>
              <ul className="space-y-1 text-sm text-slate-600 text-chinese">
                <li>· 清晰、有细微差别的立场，贯穿全文</li>
                <li>· 正文1让步后再以正文2提出更有力的反驳——精致结构</li>
                <li>· 主题句起到每个段落的迷你论点的作用</li>
                <li>· 结论增加了洞察而非简单重复</li>
              </ul>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
              <p className="text-xs font-semibold text-amber-700 uppercase mb-2">考官批评</p>
              <ul className="space-y-1 text-sm text-slate-600 text-chinese">
                <li>· 第三段的一个例子可以更具体（'research suggests...' 后没有引用具体研究）</li>
              </ul>
            </div>
          </div>
        </Card>
      </section>

      {/* Three structures */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">三种结构选择</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            { title: "A: 强立场单边", desc: "引言：明确同意/不同意。正文1-2：两个理由+支撑。结论：重申立场。适用：你有坚定的、可辩护的观点。" },
            { title: "B: 有细微差别的立场", desc: "引言：有保留的立场。正文1：让步——承认对方观点。正文2：主要论证——为什么你的立场更强。结论：强化细微立场。推荐 Band 8+。" },
            { title: "C: 取决于情境", desc: "引言：立场 = '取决于X因素'。正文1：条件A下，X正确。正文2：条件B下，Y正确。结论：答案是情境相关的，但偏向一方。" },
          ].map((s) => (
            <Card key={s.title} padding="md">
              <h3 className="text-sm font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-500 text-chinese">{s.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Expression bank */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">核心表达</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            { group: "表明立场", items: "I strongly believe that... / I firmly take the view that... / It is my contention that... / I am largely in agreement with the proposition that... / While I accept that..., I believe that..." },
            { group: "让步", items: "Admittedly, there is some truth to... / It is true that... / One cannot dismiss the argument that... / There is considerable merit in the view that..." },
            { group: "强化立场", items: "However, this does not mean that... / That said, the weight of evidence suggests... / Nevertheless, I maintain that... / While this is a valid concern, it is outweighed by..." },
          ].map((e) => (
            <Card key={e.group} padding="md">
              <h3 className="text-xs font-semibold text-blue-600 uppercase mb-2">{e.group}</h3>
              <p className="text-sm text-slate-600 font-mono leading-relaxed">{e.items}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Common mistakes */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">常见错误</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { mistake: "完全骑墙：'It depends on the situation'，没有明确立场", fix: "可以精细化，但必须有立场。'Largely agree' 或 'Agree with reservations' 都可以。" },
            { mistake: "论点没有支撑——只说'我觉得这是对的'", fix: "每个论点都要有解释（为什么）+ 例子（例如）" },
            { mistake: "让步段落过于敷衍", fix: "认真对待对方观点——这会让你的论证更有说服力" },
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
