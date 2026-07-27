import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { BRAND_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "预约与退款政策",
  description: `${BRAND_NAME}的课程预约、改期和退款规则。`,
};

export default function RefundPolicyPage() {
  return (
    <MainLayout>
      <section className="min-h-[100dvh] pt-24 pb-16">
        <div className="mx-auto max-w-2xl px-4 lg:px-8">
          <h1 className="text-3xl font-semibold text-slate-900">
            预约与退款政策
          </h1>
          <p className="mt-2 text-sm text-slate-500">最后更新日期：[待定]</p>

          <div className="mt-10 space-y-8 text-base leading-relaxed text-slate-600 text-chinese">
            {[
              {
                title: "1. 课程预约",
                body: "用户可通过平台或联系客服预约服务时间。预约确认后，用户将收到确认通知。",
              },
              {
                title: "2. 改期规则",
                body: "如需改期，请在预约时间前[待定时间]联系客服。具体改期规则以预约时的说明为准。",
              },
              {
                title: "3. 退款规则",
                body: "退款规则根据服务类型和完成情况而定。具体退款条款将在服务购买前明确告知。正式上线前以实际规则替换本占位内容。",
              },
              {
                title: "4. 取消政策",
                body: "如需取消已预约的服务，请在预约时间前[待定时间]联系客服。逾期取消可能影响退款金额。",
              },
              {
                title: "5. 联系方式",
                body: "如需改期、取消或咨询退款事宜，请联系客服：[CONTACT_INFORMATION]",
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
