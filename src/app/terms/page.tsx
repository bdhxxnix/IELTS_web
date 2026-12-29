import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { BRAND_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "用户协议",
  description: `${BRAND_NAME}的用户使用协议。`,
};

export default function TermsPage() {
  return (
    <MainLayout>
      <section className="min-h-[100dvh] pt-24 pb-16">
        <div className="mx-auto max-w-2xl px-4 lg:px-8">
          <h1 className="text-3xl font-semibold text-slate-900">用户协议</h1>
          <p className="mt-2 text-sm text-slate-500">最后更新日期：2026 年 12 月 29 日</p>

          <div className="mt-10 space-y-8 text-base leading-relaxed text-slate-600 text-chinese">
            {[
              {
                title: "1. 平台性质",
                body: `${BRAND_NAME}是独立的语言学习与考试辅导平台。我们与British Council、IDP及Cambridge University Press & Assessment不存在隶属、赞助或官方合作关系。`,
              },
              {
                title: "2. 服务说明",
                body: "平台提供雅思备考相关的诊断、反馈和教学服务。具体的服务内容、价格和交付时间以各服务页面的说明为准。",
              },
              {
                title: "3. 用户责任",
                body: "用户应确保提交的内容为本人原创或拥有合法上传权限。用户不得上传侵犯他人知识产权的内容。",
              },
              {
                title: "4. 诊断结果说明",
                body: "平台提供的自动诊断结果仅用于学习参考，不代表IELTS官方评分。教师反馈基于教师个人经验和专业判断。",
              },
              {
                title: "5. 知识产权",
                body: "平台上的原创诊断题目、写作提示和口语话题归平台所有。用户提交的作文和录音归用户所有。",
              },
              {
                title: "6. 免责声明",
                body: "我们不承诺特定的考试成绩。最终成绩受到语言基础、学习投入、备考周期和临场发挥等因素影响。",
              },
            ].map((section) => (
              <section key={section.title}>
                <h2 className="text-xl font-semibold text-slate-900">
                  {section.title}
                </h2>
                <p className="mt-3">{section.body}</p>
              </section>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
