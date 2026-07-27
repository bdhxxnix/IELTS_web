import { Card } from "@/components/shared/Card";
import { Button } from "@/components/shared/Button";
import type { ServiceRecommendation as SRType } from "@/lib/types";

interface ServiceRecommendationProps {
  recommendations: SRType[];
}

export function ServiceRecommendation({
  recommendations,
}: ServiceRecommendationProps) {
  return (
    <div>
      <h3 className="mb-4 text-lg font-semibold text-slate-900">
        推荐服务
      </h3>
      <p className="mb-5 text-sm text-slate-500">
        根据你的诊断结果，以下服务可能对现阶段最有帮助。你也可以选择继续自学，无需立即购买。
      </p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {recommendations.map((rec) => (
          <Card key={rec.title} className="flex flex-col">
            <h4 className="text-base font-semibold text-slate-900">
              {rec.title}
            </h4>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500 text-chinese">
              {rec.description}
            </p>
            <Button
              variant="primary"
              size="sm"
              href={rec.ctaHref}
              className="mt-4"
            >
              {rec.ctaLabel}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
