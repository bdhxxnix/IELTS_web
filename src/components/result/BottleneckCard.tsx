import { Card } from "@/components/shared/Card";
import { PillBadge } from "@/components/shared/PillBadge";
import type { Bottleneck } from "@/lib/types";

interface BottleneckCardProps {
  title: string;
  bottleneck: Bottleneck;
}

const variantMap = {
  critical: "critical" as const,
  warning: "warning" as const,
  good: "good" as const,
};

export function BottleneckCard({ title, bottleneck }: BottleneckCardProps) {
  return (
    <Card className="flex h-full flex-col">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-sm font-semibold text-slate-700">{title}</h4>
        <PillBadge variant={variantMap[bottleneck.type]}>
          {bottleneck.type === "critical"
            ? "关键"
            : bottleneck.type === "warning"
              ? "需要注意"
              : "良好"}
        </PillBadge>
      </div>
      <p className="text-sm font-medium text-slate-900">{bottleneck.title}</p>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500 text-chinese">
        {bottleneck.description}
      </p>
    </Card>
  );
}
