import { Card } from "@/components/shared/Card";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { PillBadge } from "@/components/shared/PillBadge";
import { Quotes } from "@phosphor-icons/react/dist/ssr";

const testimonials = [
  {
    nickname: "[学生昵称 A]",
    startScore: 6.0,
    targetScore: 7.0,
    duration: "8周",
    service: "作文精批",
    quote:
      "以前收到的反馈通常只是「论证不充分」，但我不知道具体应该怎么改。老师把主体段拆开以后，我才发现自己的例子和观点之间没有真正建立联系。",
  },
  {
    nickname: "[学生昵称 B]",
    startScore: 5.5,
    targetScore: 6.5,
    duration: "6周",
    service: "口语模考",
    quote:
      "口语模考后老师给出了非常具体的反馈，包括我习惯性重复的连接词和几个高频语法错误。有目的地练了两周，明显感觉回答更流畅了。",
  },
  {
    nickname: "[学生昵称 C]",
    startScore: 6.5,
    targetScore: 7.5,
    duration: "12周",
    service: "一对一课程",
    quote:
      "最有用的是老师帮我制定了每周的具体任务，不是泛泛的「多写多练」，而是每周重点解决一个问题，12周下来能清楚看到自己的变化。",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeader
          headline="真实的进步，来自对具体问题的持续修正"
          subtext="以下是使用过我们服务的学生反馈。当前所有案例均为占位内容，将在获得真实学生授权后替换。"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.nickname} delay={i * 0.12}>
              <Card className="flex h-full flex-col">
                <PillBadge variant="info" className="self-start">
                  占位内容
                </PillBadge>

                {/* Quote */}
                <div className="mt-4 flex-1">
                  <Quotes
                    size={28}
                    weight="duotone"
                    className="mb-3 text-blue-200"
                  />
                  <blockquote className="text-base leading-relaxed text-slate-600 text-chinese">
                    {t.quote}
                  </blockquote>
                </div>

                {/* Attribution */}
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="font-semibold text-slate-900">{t.nickname}</p>
                  <p className="mt-1 text-sm text-slate-500">
                    {t.startScore} → 目标 {t.targetScore}
                  </p>
                  <p className="text-sm text-slate-400">
                    备考{t.duration} | 使用{t.service}
                  </p>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          以上为占位示例。所有真实案例将在获得学生书面授权后发布，并标明实际成绩与备考周期。
        </p>
      </div>
    </section>
  );
}
