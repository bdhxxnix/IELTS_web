import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/shared/Card";
import { Button } from "@/components/shared/Button";
import { BRAND_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "登录",
  description: `登录${BRAND_NAME}，查看你的诊断记录和学习进度。`,
};

export default function LoginPage() {
  return (
    <MainLayout>
      <section className="min-h-[100dvh] pt-24 flex items-center justify-center bg-slate-50">
        <div className="mx-auto max-w-sm px-4 text-center">
          <Card padding="lg">
            <h1 className="text-2xl font-semibold text-slate-900">登录</h1>
            <p className="mt-2 text-sm text-slate-500">
              登录功能即将上线。目前无需登录即可使用免费诊断。
            </p>

            <div className="mt-8 space-y-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left">
                <p className="text-sm font-medium text-slate-700">
                  微信登录
                </p>
                <p className="mt-1 text-xs text-slate-400">即将支持</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left">
                <p className="text-sm font-medium text-slate-700">
                  邮箱登录
                </p>
                <p className="mt-1 text-xs text-slate-400">即将支持</p>
              </div>
            </div>

            <div className="mt-8">
              <Button variant="primary" href="/assessment">
                无需登录，开始免费诊断
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </MainLayout>
  );
}
