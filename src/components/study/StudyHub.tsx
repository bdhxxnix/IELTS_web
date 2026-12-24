import { bandRequirements, scoringData, strategies } from "@/lib/guides";
import type { Skill } from "@/lib/cambridge";

const names = { listening: "听力", reading: "阅读", writing: "写作", speaking: "口语" };

export function StudyHub({ skill }: { skill: Skill }) {
  const name = names[skill];
  const score = scoringData.find(s => s.skill.startsWith(name))!;
  const tips = strategies.find(s => s.skill.startsWith(name))!;
  return <>
    <h1 className="mb-6 text-3xl font-bold text-slate-950">{name}技巧</h1>
    <div className="guides">
      <details name={skill}>
        <summary data-step="01">评分标准</summary>
        {score.dimensions.map(d => <article key={d.name}><h3>{d.name}</h3><p>{d.description}</p></article>)}
      </details>
      <details name={skill}>
        <summary data-step="02">能力需求</summary>
        {bandRequirements.map((b,i) => <article key={b.band}>
          <h3>{b.band} · {b.tagline}</h3>
          {score.dimensions.map(d => <p key={d.name}>{d.name} · {d.bands[i].text}</p>)}
          <details><summary>通用能力与学习建议</summary>
            {b.requirements.map(r => <p key={r.area}>{r.area} · {r.detail}</p>)}
            <p>{b.focus}</p>
          </details>
        </article>)}
      </details>
      <details name={skill}>
        <summary data-step="03">答题技巧</summary>
        {tips.sections.map(s => <article key={s.title}><h3>{s.title}</h3>
          <ul className="list-disc pl-5">{s.tips.map(t => <li key={t}>{t}</li>)}</ul>
        </article>)}
      </details>
    </div>
  </>;
}
