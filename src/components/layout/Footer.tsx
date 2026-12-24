import Link from "next/link";
import { BRAND_NAME, TRADEMARK_DISCLAIMER } from "@/lib/constants";

export function Footer() {
  return <footer className="border-t border-slate-200 bg-white">
    <div className="mx-auto max-w-7xl px-5 py-10 text-sm text-slate-600 lg:px-8">
      <div className="flex flex-wrap gap-5">
        <Link className="mr-auto font-semibold" href="/">{BRAND_NAME}</Link>
        <Link href="/#faq">常见问题</Link>
        <Link href="/terms">用户协议</Link>
        <Link href="/privacy">隐私政策</Link>
        <Link href="/refund-policy">预约与退款</Link>
      </div>
      <p className="mt-5 text-xs leading-6">{TRADEMARK_DISCLAIMER}</p>
    </div>
  </footer>;
}
