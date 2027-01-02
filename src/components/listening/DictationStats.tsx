import type { Attempt } from "@/lib/dictation";

export function DictationStats({ records }: { records: Attempt[] }) {
  const scores = records.map((r) => r.pct);
  const recent = records.slice(-10);
  const mean = scores.length
    ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
    : undefined;
  const points = recent.map(({ pct }, i) => ({
    x: recent.length === 1 ? 50 : 6 + (88 * i) / (recent.length - 1),
    y: 100 - pct,
  }));
  return (
    <section className="wl-panel wl-stats">
      <div className="wl-heading">
        <h2>正确率趋势</h2>
        <span>
          {records.length > 10
            ? "最近 10 次"
            : "共 " + records.length + " 次练习"}
        </span>
      </div>
      <dl>
        {[
          ["上次正确率", scores.at(-1)],
          ["平均正确率", mean],
          ["最高正确率", scores.length ? Math.max(...scores) : undefined],
        ].map(([name, value]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{value === undefined ? "—" : value + "%"}</dd>
          </div>
        ))}
      </dl>
      {recent.length ? (
        <div className="wl-chart" aria-label="每次练习正确率">
          {[100, 50, 0].map((n) => (
            <div className="wl-gridline" key={n} style={{ top: 100 - n + "%" }}>
              <span>{n}%</span>
            </div>
          ))}
          {recent.length > 1 && (
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polyline
                points={points.map((p) => p.x + "," + p.y).join(" ")}
                stroke="currentColor"
                strokeWidth="3"
                vectorEffect="non-scaling-stroke"
                fill="none"
                strokeLinejoin="round"
              />
            </svg>
          )}
          {points.map(({ x, y }, i) => (
            <div key={i} className="wl-plot" style={{ left: x + "%" }}>
              <strong
                style={{ top: y + "%" }}
                title={"第 " + recent[i].n + " 次 · " + recent[i].pct + "%"}
              >
                <span>{recent[i].pct}%</span>
              </strong>
              <small>第 {recent[i].n} 次</small>
            </div>
          ))}
        </div>
      ) : (
        <p>完成第一次听写后，这里会显示你的正确率。</p>
      )}
      {recent.length === 1 && <p>再完成一次听写，就能对比两次成绩。</p>}
    </section>
  );
}
