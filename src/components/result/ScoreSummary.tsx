import { Card } from "@/components/shared/Card";
import type { DiagnosticResult } from "@/lib/types";

interface ScoreSummaryProps {
  result: DiagnosticResult;
}

export function ScoreSummary({ result }: ScoreSummaryProps) {
  const stats = [
    { label: "当前水平", value: result.currentLevel.toFixed(1), unit: "/9" },
    { label: "目标分数", value: result.targetScore.toFixed(1), unit: "/9" },
    {
      label: "分数差距",
      value: result.scoreGap.toFixed(1),
      unit: "分",
      highlight: true,
    },
    { label: "距考试", value: result.daysUntilExam.toString(), unit: "天" },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="text-center">
          <p className="text-xs text-slate-400">{stat.label}</p>
          <p
            className={`mt-1 font-mono text-3xl font-bold ${
              stat.highlight ? "text-amber-500" : "text-slate-900"
            }`}
          >
            {stat.value}
            <span className="text-sm font-normal text-slate-400">
              {stat.unit}
            </span>
          </p>
        </Card>
      ))}
    </div>
  );
}
