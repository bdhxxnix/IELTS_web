import Link from "next/link";
import { BRAND_NAME, CONTACT_INFORMATION, TRADEMARK_DISCLAIMER } from "@/lib/constants";

const footerLinks = {
  services: [
    { label: "免费诊断", href: "/assessment" },
    { label: "作文精批", href: "/services/writing" },
    { label: "口语模考", href: "/services/speaking" },
    { label: "一对一课程", href: "/services/one-to-one" },
  ],
  support: [
    { label: "常见问题", href: "/#faq" },
    { label: "联系客服", href: "#" },
    { label: "预约与退款", href: "/refund-policy" },
    { label: "数据删除申请", href: "#" },
  ],
  legal: [
    { label: "用户协议", href: "/terms" },
    { label: "隐私政策", href: "/privacy" },
    { label: "版权声明", href: "#" },
    { label: "未成年人保护说明", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="text-lg font-semibold tracking-[-0.01em] text-slate-900"
            >
              {BRAND_NAME}
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              帮助已有基础的中国考生建立清晰、可执行、可复盘的雅思冲刺路径。
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900">服务</h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 transition-colors hover:text-blue-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900">支持</h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 transition-colors hover:text-blue-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900">法律</h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 transition-colors hover:text-blue-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact */}
        <div className="mt-12 border-t border-slate-200 pt-8">
          <p className="text-sm text-slate-500">{CONTACT_INFORMATION}</p>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 border-t border-slate-200 pt-8">
          <p className="text-xs leading-relaxed text-slate-400">
            {TRADEMARK_DISCLAIMER}
          </p>
          <p className="mt-4 text-xs text-slate-400">
            &copy; {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
