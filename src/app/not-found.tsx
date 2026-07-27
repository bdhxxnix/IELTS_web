import Link from "next/link";
import { Button } from "@/components/shared/Button";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-slate-50 px-4">
      <div className="text-center">
        <p className="font-mono text-5xl font-bold text-slate-300">404</p>
        <h1 className="mt-4 text-2xl font-semibold text-slate-900">
          页面未找到
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          你访问的页面不存在或已被移除。
        </p>
        <Button variant="primary" href="/" className="mt-6">
          返回首页
        </Button>
      </div>
    </div>
  );
}
