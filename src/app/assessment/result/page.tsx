import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { ResultDashboard } from "@/components/result/ResultDashboard";

export const metadata: Metadata = {
  title: "你的冲刺诊断报告",
  description: "查看你的个性化雅思冲刺诊断结果，了解主要瓶颈和优先训练计划。",
};

export default function ResultPage() {
  return (
    <MainLayout>
      <section className="min-h-[100dvh] bg-slate-50 pt-24 pb-16">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <ResultDashboard />
        </div>
      </section>
    </MainLayout>
  );
}
