import { Card } from "@/components/shared/Card";
import { ProgressBar } from "@/components/shared/ProgressBar";
import type { SkillProfile as SkillProfileType } from "@/lib/types";

interface SkillProfileProps {
  skills: SkillProfileType[];
}

export function SkillProfile({ skills }: SkillProfileProps) {
  return (
    <Card>
      <h3 className="mb-5 text-lg font-semibold text-slate-900">
        四科能力概览
      </h3>
      <div className="space-y-4">
        {skills.map((skill) => (
          <ProgressBar
            key={skill.name}
            label={skill.name}
            value={skill.score}
            max={skill.maxScore}
            size="md"
            color={skill.score < 6 ? "amber" : "blue"}
            showValue
          />
        ))}
      </div>
      <p className="mt-4 text-xs text-slate-400">
        分数来源：你提供的最近考试成绩，仅供参考
      </p>
    </Card>
  );
}
