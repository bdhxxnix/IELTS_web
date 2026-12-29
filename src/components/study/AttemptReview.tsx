"use client";

import { useEffect, useState } from "react";
import { loadPracticePaper } from "@/lib/practice-paper-cache";

const base = "/IELTS_web/exam/";
type SavedAttempt = {
  completedAt: string;
  score: number;
  answers: string[];
  correctAnswers: string[];
};
type Paper = Record<string, string[]>;
type Item = {
  n: number;
  prompt: string;
  answer: string;
  correct: string;
};

function extract(paper: Paper, skill: string, attempt: SavedAttempt) {
  const sections = skill === "listening" ? ["l1","l2","l3","l4"] : ["r1","r2","r3"];
  const lines = sections.flatMap(section => paper[section] || []);
  return attempt.answers.flatMap((answer, index): Item[] => {
    const correct = attempt.correctAnswers[index] || "";
    const normalized = (value: string) => value.trim().toLowerCase().replace(/[.,]/g, "");
    if (normalized(answer) === normalized(correct)) return [];
    const marker = "{" + (index + 1) + "}";
    const found = lines.find(line => line.includes(marker));
    const prompt = found?.replaceAll(marker, "_____").replace(/s+/g, " ").trim()
      || "题目内容请在原试卷中查看";
    return [{ n: index + 1, prompt, answer: answer || "未作答", correct: correct || "—" }];
  });
}

export function AttemptReview({ item, payload }: { item: string; payload: string }) {
  const [attempts, setAttempts] = useState<SavedAttempt[]>([]);
  const [paper, setPaper] = useState<Paper>();
  const match = /^ielts:c(d+):(listening|reading):(d+):history$/.exec(item);
  useEffect(() => {
    try {
      const parsed = JSON.parse(payload);
      if (Array.isArray(parsed)) setAttempts(parsed.slice(0, 3));
    } catch {}
  }, [payload]);
  useEffect(() => {
    if (!match) return;
    const [, book, , test] = match;
    loadPracticePaper<Paper>(base + book + (Number(test) + 1) + ".json")
      .then(setPaper).catch(() => setPaper({}));
  }, [item]);
  if (!match) return <p>交卷记录格式无法读取。</p>;
  if (!paper) return <p>正在加载题目…</p>;
  return <div className="attempt-review-list">
    {attempts.map((attempt, index) => {
      const items = extract(paper, match[2], attempt);
      return <details key={index} open={index === 0}>
        <summary>{new Date(attempt.completedAt).toLocaleString()} · {attempt.score}/40 · 错误或未答 {items.length} 题</summary>
        {!items.length ? <p>本次全部答对。</p> : <ol>
          {items.map(q => <li key={q.n}>
            <b>第 {q.n} 题</b>
            <p>{q.prompt}</p>
            <p>学生答案　{q.answer}</p>
            <p>正确答案　{q.correct}</p>
          </li>)}
        </ol>}
      </details>;
    })}
  </div>;
}
