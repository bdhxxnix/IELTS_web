import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

interface PracticeCTAProps {
  className?: string;
}

export function PracticeCTA({ className = "" }: PracticeCTAProps) {
  return (
    <div
      className={`rounded-xl border border-orange-200 bg-gradient-to-br from-orange-50 to-white p-5 ${className}`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            准备练习这道题？
          </h3>
          <p className="mt-0.5 text-xs text-slate-500 text-chinese">
            限时写作 + 自评清单，模拟真实考试环境
          </p>
        </div>
        <Link
          href="/writing/practice"
          className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-600 transition-colors flex-shrink-0"
        >
          开始练习
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
