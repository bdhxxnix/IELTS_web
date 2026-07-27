import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { BRAND_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "隐私政策",
  description: `${BRAND_NAME}的隐私政策与数据保护说明。`,
};

export default function PrivacyPage() {
  return (
    <MainLayout>
      <section className="min-h-[100dvh] pt-24 pb-16">
        <div className="mx-auto max-w-2xl px-4 lg:px-8">
          <h1 className="text-3xl font-semibold text-slate-900">隐私政策</h1>
          <p className="mt-2 text-sm text-slate-500">
            最后更新日期：[待定]
          </p>

          <div className="mt-10 space-y-8 text-base leading-relaxed text-slate-600 text-chinese">
            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                1. 信息收集
              </h2>
              <p className="mt-3">
                我们收集你主动提供的信息，包括但不限于：雅思成绩、学习背景、提交的作文和口语录音。我们不会在未经你明确同意的情况下收集超出诊断和教学需要的信息。
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                2. 信息使用
              </h2>
              <p className="mt-3">
                你提供的信息仅用于以下目的：生成个性化诊断报告、提供教学反馈、改善服务质量。未经你的明确同意，我们不会将你的信息用于其他目的。
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                3. 数据存储
              </h2>
              <p className="mt-3">
                诊断数据默认保存在你的本地浏览器中。如果你使用教师服务，提交的内容将对提供服务的教师可见。我们采取合理的安全措施保护你的信息。
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                4. 数据删除
              </h2>
              <p className="mt-3">
                你可以随时在浏览器设置中清除本地存储的数据。如需删除已提交给教师的作文或录音，请联系客服申请。我们将在收到申请后的合理时间内处理。
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                5. 第三方分享
              </h2>
              <p className="mt-3">
                我们不会在未经你明确同意的情况下，将你的个人信息、作文、录音分享给第三方，除非法律要求。
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                6. 联系方式
              </h2>
              <p className="mt-3">
                如果你对隐私政策有任何疑问，请通过以下方式联系我们：[CONTACT_INFORMATION]
              </p>
            </section>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
