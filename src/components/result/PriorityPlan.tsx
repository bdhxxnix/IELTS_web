import { Card } from "@/components/shared/Card";
import type { PriorityItem } from "@/lib/types";

interface PriorityPlanProps {
  items: PriorityItem[];
  workload: string;
}

export function PriorityPlan({ items, workload }: PriorityPlanProps) {
  return (
    <Card>
      <h3 className="mb-1 text-lg font-semibold text-slate-900">
        未来两周优先计划
      </h3>
      <p className="mb-5 text-sm text-slate-500">建议工作量：{workload}</p>

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.rank} className="flex gap-4">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-blue-100 font-mono text-sm font-bold text-blue-600">
              {item.rank}
            </div>
            <div>
              <h4 className="text-base font-medium text-slate-900">
                {item.title}
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-slate-500 text-chinese">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
