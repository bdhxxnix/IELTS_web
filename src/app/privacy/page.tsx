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
            最后更新日期：2026 年 12 月 29 日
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
                访客练习和诊断记录保存在当前浏览器，直到你清除记录或浏览器移除数据。登录后的学习记录保存在本机并同步到腾讯云开发。仅退出登录会保留本地副本。云端学习记录不会随退出登录或清理浏览器而删除。
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                4. 数据删除
              </h2>
              <p className="mt-3">
                在账号页选择「退出并清除本机记录」，可清除当前账号的本地学习副本、访客练习和诊断记录。共用设备请先确认没有他人需要保留的访客记录。撤回作文会删除该次提交及评语，退出班级会删除该班级的作文副本与评语。
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                5. 第三方分享
              </h2>
              <p className="mt-3">
                新加入班级时默认分享听读成绩、日期和题型统计。开启完整分享后，教师还可查看已同步的作答、草稿、批注、笔记和个人资料。暂停后，教师仍能查看成绩汇总和你单独提交的作文。已加入的学生可在「我的班级」确认当前设置。使用在线 AI 批改时，正文和题目编号会发至云端处理。
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                6. 联系方式
              </h2>
              <p className="mt-3">
                如需申请删除云端记录，请通过原报名或班级联系渠道向授课方说明要删除的记录范围，或请班级教师转交申请。请勿发送密码和验证码。
              </p>
            </section>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
