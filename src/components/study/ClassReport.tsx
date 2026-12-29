import { accuracy, average, type Attempt } from "@/lib/class-report";

export function ClassReport({ list, details }: { list: Attempt[]; details: boolean }) {
  if (!list.length) return <p>还没有已同步的听力或阅读真题成绩。</p>;
  const types = accuracy(list);
  const today = new Date().setHours(0, 0, 0, 0);
  const week = new Date(today);
  week.setDate(week.getDate() - 6);
  const minutes = (since: number) => {
    const timed = list.filter(a => a.at >= since && a.seconds !== undefined);
    return timed.length ? Math.round(timed.reduce((sum, a) => sum + (a.seconds || 0), 0) / 60) + " 分钟" : "—";
  };
  const mistakes = new Map<string, number>();
  if (details) for (const a of list) {
    for (const n of a.missed || []) {
      const key = a.paper + " 第 " + n + " 题";
      mistakes.set(key, (mistakes.get(key) || 0) + 1);
    }
  }
  const repeated = [...mistakes].filter(([, count]) => count > 1).sort((a,b) => b[1] - a[1]).slice(0,5);
  return <>
    <h3>真题成绩 · {list.length} 次</h3>
    {details && <p>已交卷用时　今天 {minutes(today)}　近七天 {minutes(+week)}</p>}
    {["听力", "阅读"].map(subject => {
      const data = list.filter(a => a.subject === subject);
      return data.length > 0 && <section key={subject}>
        <h4>{subject}均分 {average(data)} · 最近十次以内，左侧最早</h4>
        <div className="score-bars">{data.slice(0, 10).reverse().map((a, i) =>
          <div key={i} title={a.paper + " " + new Date(a.at).toLocaleDateString()}>
            <span>{a.score}</span><i style={{ height: Math.max(2, a.score * 2) }} />
          </div>)}</div>
      </section>;
    })}
    {types.length > 0 && <section>
      <h3>题型正确率（含未答题）</h3>
      {types.map(t => <div className="accuracy-row" key={t.name}>
        <span>{t.name}</span><progress max={t.count} value={t.hits} />
        <span>{t.hits}/{t.count} · {Math.round(t.hits * 100 / t.count)}%</span>
      </div>)}
      {types[0].hits < types[0].count && <p>建议先练{types[0].name}，复盘错题后再做一套真题。</p>}
    </section>}
    {!!repeated.length && <p>反复失分（含未答）　{repeated.map(([q, n]) => q + " × " + n).join("、")}</p>}
    <details><summary>查看交卷记录</summary>
      {list.map((a, i) => <p key={i}>{new Date(a.at).toLocaleDateString()}　{a.paper}　{a.score}/40
        {details && a.seconds !== undefined && " · " + Math.round(a.seconds / 60) + " 分钟"}</p>)}
    </details>
  </>;
}
