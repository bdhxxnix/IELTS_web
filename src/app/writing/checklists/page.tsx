import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, CheckSquare, Check } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "检查清单 — 写作备考",
  description: "IELTS 写作检查清单 — 写作前、中、后的实用清单和按分数段检查要点。",
};

const task1Pre = [
  "已确认图表类型（折线/柱状/饼图/表格/流程/地图/混合）",
  "理解数据代表的内容（已阅读标题和轴标签）",
  "已记录时间段和测量单位",
  "已扫描 3-5 个最重要的特征：最高值、最低值、最大变化、整体趋势/模式、异常/意外",
  "已决定概述——主要故事是什么？",
  "已决定分组策略",
  "已选择 4-8 个具体数据点（不是每个数字）",
];

const task1During = [
  "引言转述题目（未照抄）",
  "已包含清晰概述（单独段或引言最后一句）",
  "概述具体——提及实际趋势/模式，非模糊泛化",
  "概述不包含具体数据值（留给主体段）",
  "每个主体段有清晰焦点",
  "已使用正确的时态一贯用到底",
  "已包含具体数据支持每个关键点",
  "已使用比较语言",
  "句子开头多样化",
  "未经描述每个数据点——选择关键特征",
  "未解释为什么（'because of economic growth' → Task 2 的领地）",
];

const task1Post = [
  "字数：150-200 词",
  "概述存在且清晰",
  "时态一贯正确",
  "所有数据值准确（已对照图表核对）",
  "无句子直接照抄题目",
  "至少 2-3 个不同的趋势动词",
  "至少 2-3 个不同的副词",
  "拼写：常见词已检查",
  "冠词和介词已检查",
];

const task2Pre = [
  "已识别题型（观点/讨论/优劣势/问题解决/双问题/权衡/正负面）",
  "已识别问题的所有部分——数问号数量",
  "是否需要我的意见？是否需要讨论双方？是否需要方案？",
  "已决定立场（在引言结尾应清晰显现）",
  "已为每个主体段头脑风暴 2-3 个主要观点",
  "已为每个主要观点想出至少一个具体例子",
  "已决定段落结构",
  "未决定写背诵的引言",
];

const task2During = [
  "引言第一句设置语境（不太宽泛，不是陈词滥调）",
  "已转述题目",
  "论点/立场清晰陈述",
  "每个主体段以清晰主题句开头",
  "每个主体段围绕一个中心观点展开",
  "每个主要观点都有解释+支持",
  "已回答问题的所有部分",
  "如果题目要求我的意见，全文都清晰（不仅是开头和结尾）",
  "已使用具体例子",
  "结论总结立场（不同于引言用词）",
  "结论未引入新论点",
  "至少一个让步结构、一个条件结构、一个关系从句",
  "词汇学术化；连接词多样且自然",
];

const task2Post = [
  "字数：250-300 词",
  "问题的所有部分已回答",
  "立场从引言到结论一致",
  "每个段落有单一清晰焦点",
  "学术常见词拼写已检查",
  "冠词（a/an/the）、介词、主谓一致、时态已检查",
  "无修辞性问句、无个人轶事、无公式化短语、无虚假数据",
];

export default function ChecklistsPage() {
  return (
    <div>
      <Link href="/writing" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6">
        <CaretLeft size={16} /> 返回写作资料库
      </Link>
      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-600"><CheckSquare size={22} weight="duotone" /></div>
        <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">检查清单</h1>
      </div>
      <p className="text-sm text-slate-500 text-chinese">每次练习写作时使用这些清单。一致的自我评估比盲目练习更重要。</p>

      {/* Task 1 */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">Task 1 — 写作前 (2-3 分钟)</h2>
        <Card padding="lg" className="mt-4">
          <ul className="space-y-2">
            {task1Pre.map((item, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-slate-600 text-chinese">
                <Check size={16} weight="bold" className="text-green-500 flex-shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-slate-900">Task 1 — 写作中</h2>
        <Card padding="lg" className="mt-4">
          <ul className="space-y-2">
            {task1During.map((item, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-slate-600 text-chinese">
                <Check size={16} weight="bold" className="text-blue-500 flex-shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-slate-900">Task 1 — 写作后</h2>
        <Card padding="lg" className="mt-4">
          <ul className="space-y-2">
            {task1Post.map((item, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-slate-600 text-chinese">
                <Check size={16} weight="bold" className="text-purple-500 flex-shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </section>

      {/* Task 2 */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">Task 2 — 写作前 (3-5 分钟)</h2>
        <Card padding="lg" className="mt-4">
          <ul className="space-y-2">
            {task2Pre.map((item, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-slate-600 text-chinese">
                <Check size={16} weight="bold" className="text-green-500 flex-shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-slate-900">Task 2 — 写作中</h2>
        <Card padding="lg" className="mt-4">
          <ul className="space-y-2">
            {task2During.map((item, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-slate-600 text-chinese">
                <Check size={16} weight="bold" className="text-blue-500 flex-shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-slate-900">Task 2 — 写作后</h2>
        <Card padding="lg" className="mt-4">
          <ul className="space-y-2">
            {task2Post.map((item, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-slate-600 text-chinese">
                <Check size={16} weight="bold" className="text-purple-500 flex-shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </section>

      {/* Band-specific */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-slate-900">按分数段检查</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            { band: "Band 6 需要", items: "立场在引言中清晰 · T1 有概述 · T2 回答问题的所有部分 · 使用段落 · 尝试复杂句 · 词汇充分" },
            { band: "Band 7 需要", items: "立场全文保持 · T1 概述清晰，关键特征精选突出 · 观点有解释延伸 · 每段有清晰中心主题 · 不常见词汇有风格意识 · 多种复杂结构，频繁无错误句子" },
            { band: "Band 8 需要", items: "立场全文发展 · T1 关键特征充分延伸 · 观点有具体支持充分发展 · 衔接管理良好不引人注意 · 巧妙使用不常见词汇 · 广泛结构，多数句子无错误" },
          ].map((b) => (
            <Card key={b.band} padding="md">
              <h3 className="text-sm font-semibold text-blue-600 mb-2">{b.band}</h3>
              <p className="text-sm text-slate-600 text-chinese leading-relaxed">{b.items}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
