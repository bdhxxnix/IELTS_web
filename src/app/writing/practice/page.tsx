import type { Metadata } from "next";
import { PracticeWorkspace } from "@/components/writing/PracticeWorkspace";

export const metadata: Metadata = {
  title: "计时写作练习",
  description:
    "模拟真实 IELTS 考试环境 — Task 1 图表作文和 Task 2 议论文的限时写作练习，含计时器、字数统计和自评清单。",
};

export default function PracticePage() {
  return <PracticeWorkspace />;
}
