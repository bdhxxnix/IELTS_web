"use client";

import { AssessmentProvider } from "@/hooks/useAssessment";
import { AssessmentForm } from "@/components/assessment/AssessmentForm";
import { DiagnosticSample } from "@/components/home/DiagnosticSample";
import { MainLayout } from "@/components/layout/MainLayout";

export default function AssessmentPage() {
  return (
    <AssessmentProvider>
      <MainLayout>
        <section className="min-h-[100dvh] bg-slate-50 pt-24 pb-16">
          <div className="mx-auto max-w-3xl px-4 lg:px-8">
            <div className="mb-8 text-center">
              <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900">
                免费诊断
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                完成以下步骤，生成你的个性化冲刺诊断报告
              </p>
            </div>

            <div className="mb-8">
              <DiagnosticSample />
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-9"><AssessmentForm /></div>
          </div>
        </section>
      </MainLayout>
    </AssessmentProvider>
  );
}
