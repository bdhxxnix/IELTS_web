"use client";

import { useState } from "react";
import { AccordionItem } from "@/components/shared/Accordion";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { RETURN_TIME } from "@/lib/constants";

const faqItems = [
  {
    id: "q1",
    question: "免费诊断包括哪些内容？",
    answer:
      "免费诊断会结合你的当前成绩、目标分数、考试日期和写作或口语样本，识别主要卡分问题，并提供初步的优先训练建议。",
  },
  {
    id: "q2",
    question: "自动诊断和教师精批有什么区别？",
    answer:
      "自动诊断适合快速发现可能存在的问题；教师精批会进一步结合文章内容、论证逻辑和表达方式，提供更具体的修改说明和训练建议。",
  },
  {
    id: "q3",
    question: "作文精批需要多长时间？",
    answer: `具体返回时间将在服务页面和下单前明确显示。正式上线前使用${RETURN_TIME}作为占位符。`,
  },
  {
    id: "q4",
    question: "口语模考如何进行？",
    answer:
      "学生预约时间后，通过在线会议完成模拟考试。教师会根据回答表现提供反馈和后续训练建议。",
  },
  {
    id: "q5",
    question: "一对一课程适合什么水平？",
    answer:
      "主要适合当前约5.5-6.5分、目标6.5-7.5分，并希望在4-12周内集中改善写作、口语或整体备考方法的学生。",
  },
  {
    id: "q6",
    question: "距离考试只有一个月还来得及吗？",
    answer:
      "一个月通常难以全面改变所有能力，但可以通过诊断确定优先级，减少重复错误，并集中改善最有可能影响成绩的问题。",
  },
  {
    id: "q7",
    question: "是否保证达到目标成绩？",
    answer:
      "我们不会承诺特定考试成绩。最终成绩受到语言基础、学习投入、备考周期和临场发挥等因素影响。平台提供的是针对性诊断、专业反馈和可执行的训练计划。",
  },
  {
    id: "q8",
    question: "课程如何预约、改期或退款？",
    answer:
      "具体规则请查看退款与预约政策。正式上线前使用真实规则替换占位内容。",
  },
  {
    id: "q9",
    question: "作文和录音会如何保存？",
    answer:
      "平台应明确说明数据存储方式、使用范围和删除流程。未经用户明确同意，不得将作文、录音或个人信息用于其他目的。",
  },
  {
    id: "q10",
    question: "这是IELTS官方平台吗？",
    answer:
      "不是。本平台是独立的语言学习与考试辅导平台，与IELTS官方机构不存在隶属、赞助或官方合作关系。",
  },
];

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="faq" className="py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <SectionHeader
          headline="常见问题"
          subtext="关于诊断、服务和备考的常见疑问。如果还有未解答的问题，欢迎联系客服。"
        />

        <ScrollReveal>
          <div className="mt-14 rounded-2xl border border-slate-200 bg-white">
            {faqItems.map((item) => (
              <AccordionItem
                key={item.id}
                id={item.id}
                question={item.question}
                answer={item.answer}
                isOpen={openId === item.id}
                onToggle={(id) => setOpenId(openId === id ? null : id)}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
