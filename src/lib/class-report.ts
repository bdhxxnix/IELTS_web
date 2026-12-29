export type RecordRow = { owner_id: string; item: string; payload: string | null };
export type Attempt = {
  paper: string;
  subject: string;
  at: number;
  score: number;
  types: [string, number, number][];
  seconds?: number;
  missed?: number[];
};

const labels: Record<string, string> = {
  "fill-blank": "填空", choice: "选择", "multiple-choice": "多选", map: "地图", matching: "匹配",
  completion: "填空", judgement: "判断", "short-answer": "简答",
};

export function reports(rows: RecordRow[]) {
  const result = new Map<string, Attempt[]>();
  const details = new Map<string, Pick<Attempt, "seconds" | "missed">>();
  for (const { owner_id, item, payload } of rows) {
    const match = /^(score|detail):ielts:c(\d+):(reading|listening):(\d+)$/.exec(item);
    if (!match || !payload) continue;
    const [, kind, book, skill, test] = match;
    const subject = skill === "reading" ? "阅读" : "听力";
    const paper = "C" + book + " Test " + (Number(test) + 1) + " " + subject;
    try {
      const entries = JSON.parse(payload);
      if (!Array.isArray(entries)) continue;
      for (const entry of entries.slice(0, 3)) {
        const at = Date.parse(entry?.completedAt);
        if (!Number.isFinite(at)) continue;
        if (kind === "detail") {
          const seconds = entry.durationSeconds;
          const missed = entry.missed;
          details.set(JSON.stringify([owner_id, paper, at]), {
            seconds: Number.isSafeInteger(seconds) && seconds >= 0 ? seconds : undefined,
            missed: Array.isArray(missed) ? missed.filter(n => Number.isInteger(n) && n >= 1 && n <= 40) : undefined,
          });
          continue;
        }
        if (!Number.isInteger(entry.score) || entry.score < 0 || entry.score > 40) continue;
        const types: Attempt["types"] = [];
        for (const [key, pair] of Object.entries(entry.breakdown || {})) {
          if (!labels[key] || !Array.isArray(pair)) continue;
          const [hits, count] = pair;
          if (Number.isInteger(hits) && Number.isInteger(count) && hits >= 0 && hits <= count && count > 0 && count <= 40) {
            types.push([subject + labels[key], hits, count]);
          }
        }
        const list = result.get(owner_id) || [];
        list.push({ at, subject, paper, score: entry.score, types });
        result.set(owner_id, list);
      }
    } catch { continue; }
  }
  for (const [uid, list] of result) {
    for (const a of list) Object.assign(a, details.get(JSON.stringify([uid, a.paper, a.at])));
    list.sort((a, b) => b.at - a.at);
  }
  return result;
}

export function average(list: Attempt[]) {
  return list.length ? (list.reduce((sum, a) => sum + a.score, 0) / list.length).toFixed(1) + "/40" : "—";
}

export function accuracy(list: Attempt[]) {
  const totals = new Map<string, { name: string; hits: number; count: number }>();
  for (const a of list) {
    for (const [name, hits, count] of a.types) {
      const item = totals.get(name) || { name, hits: 0, count: 0 };
      item.hits += hits;
      item.count += count;
      totals.set(name, item);
    }
  }
  return [...totals.values()].sort((a, b) => a.hits / a.count - b.hits / b.count);
}
