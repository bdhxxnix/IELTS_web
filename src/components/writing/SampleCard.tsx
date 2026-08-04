import type { ReactNode } from "react";
import Image from "next/image";
import { Card } from "@/components/shared/Card";
import { Star, ArrowSquareOut } from "@phosphor-icons/react/dist/ssr";

interface SampleCardProps {
  /** e.g. "Band 8.5" or "Official Sample" */
  band: string;
  /** Band level determines accent color */
  bandLevel?: 9 | 8 | 7 | 6 | 5;
  /** Source attribution */
  source: string;
  /** Link to original source */
  sourceUrl?: string;
  /** The question/prompt text */
  prompt: string;
  /** Chart image URL (from official source) */
  imageUrl?: string;
  /** Alt text for the chart image */
  imageAlt?: string;
  /** The model answer — can be full text or excerpts */
  children: ReactNode;
  /** Optional examiner comments */
  examinerNote?: string;
}

const bandColors: Record<number, string> = {
  9: "bg-purple-100 text-purple-700",
  8: "bg-amber-100 text-amber-700",
  7: "bg-blue-100 text-blue-700",
  6: "bg-orange-100 text-orange-700",
  5: "bg-red-100 text-red-700",
};

export function SampleCard({
  band,
  bandLevel = 8,
  source,
  sourceUrl,
  prompt,
  imageUrl,
  imageAlt = "IELTS Writing Task chart or diagram",
  children,
  examinerNote,
}: SampleCardProps) {
  return (
    <Card padding="lg" className="overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${bandColors[bandLevel]}`}>
          <Star size={12} weight="fill" />
          {band}
        </span>
        {sourceUrl ? (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-blue-500 transition-colors"
          >
            {source}
            <ArrowSquareOut size={12} />
          </a>
        ) : (
          <span className="text-xs text-slate-400">{source}</span>
        )}
      </div>

      {/* Prompt */}
      <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 mb-5">
        <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">
          考试题目
        </p>
        <p className="text-sm leading-relaxed text-slate-700 text-chinese">
          {prompt}
        </p>
      </div>

      {/* Chart Image */}
      {imageUrl && (
        <div className="mb-5 rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
            题目图表
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <Image
            src={imageUrl}
            alt={imageAlt}
            width={800}
            height={500}
            unoptimized
            className="mx-auto max-w-lg w-full rounded-lg border border-slate-100 h-auto"
          />
          <p className="mt-2 text-xs text-slate-400">
            来源：{source}
          </p>
        </div>
      )}

      {/* Model Answer */}
      <div className="rounded-xl border border-green-200 bg-green-50/30 p-4 mb-4">
        <p className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-3">
          范文
        </p>
        <div className="text-sm leading-relaxed text-slate-700 text-chinese space-y-3">
          {children}
        </div>
      </div>

      {/* Examiner Note */}
      {examinerNote && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
          <p className="text-xs font-semibold text-amber-700 uppercase tracking-wider mb-2">
            考官点评
          </p>
          <p className="text-sm leading-relaxed text-slate-600 text-chinese">
            {examinerNote}
          </p>
        </div>
      )}
    </Card>
  );
}
