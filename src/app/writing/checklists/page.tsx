import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Card } from "@/components/shared/Card";
import { CaretLeft, CheckSquare, Check } from "@phosphor-icons/react/dist/ssr";
import {
  TASK1_PRE_CHECKLIST,
  TASK1_DURING_CHECKLIST,
  TASK1_POST_CHECKLIST,
  TASK2_PRE_CHECKLIST,
  TASK2_DURING_CHECKLIST,
  TASK2_POST_CHECKLIST,
} from "@/lib/checklist-data";

export const metadata: Metadata = {
  title: "检查清单 — 写作备考",
  description: "IELTS 写作检查清单 — 写作前、中、后的实用清单和按分数段检查要点。",
};

export default function ChecklistsPage() {
  return (
    <div>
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
            {TASK1_PRE_CHECKLIST.map((item, i) => (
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
            {TASK1_DURING_CHECKLIST.map((item, i) => (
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
            {TASK1_POST_CHECKLIST.map((item, i) => (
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
            {TASK2_PRE_CHECKLIST.map((item, i) => (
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
            {TASK2_DURING_CHECKLIST.map((item, i) => (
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
            {TASK2_POST_CHECKLIST.map((item, i) => (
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
