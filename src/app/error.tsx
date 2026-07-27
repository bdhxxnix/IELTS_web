"use client";

import { Button } from "@/components/shared/Button";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-slate-50 px-4">
      <div className="text-center">
        <h1 className="text-3xl font-semibold text-slate-900">出错了</h1>
        <p className="mt-2 text-sm text-slate-500">
          页面加载时出现了问题，请稍后重试。
        </p>
        <Button variant="primary" onClick={reset} className="mt-6">
          重新加载
        </Button>
      </div>
    </div>
  );
}
