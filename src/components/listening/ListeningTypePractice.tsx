"use client";

import { studyStore } from "@/lib/study-store";

import { Annotations } from "@/components/study/Annotations";

import { StudyLoading } from "@/components/study/StudyLoading";

import { useEffect, useRef, useState } from "react";
import { books, grade, volumes, type Volume } from "@/lib/cambridge";
import { listeningCategories, type QuestionType } from "@/lib/listening-data";
import { loadPracticePaper, mapWithConcurrency } from "@/lib/practice-paper-cache";

type PaperText = Record<string, string[]>;
import { groupExercises, type Exercise } from "@/lib/listening-groups";
type LoadedPaper = { volume: Volume; test: number; paper: PaperText };

const base = "/IELTS_web/";
const storageKey = (volume: Volume, test: number) => "ielts:type-practice:" + volume + ":" + test;

function choices(code: string) {
  if (code === "true") return ["TRUE", "FALSE", "NOT GIVEN"];
  if (code === "yes") return ["YES", "NO", "NOT GIVEN"];
  if (code === "roman") return ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix"];
  return code ? Array.from({ length: code.charCodeAt(0) - 64 }, (_, i) => String.fromCharCode(65 + i)) : [];
}

export function ListeningTypePractice() {
  const [type, setType] = useState<QuestionType>("fill-blank");
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [checked, setChecked] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [failedCount, setFailedCount] = useState(0);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const focusedCardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let alive = true;
    const entries = volumes.flatMap(volume => books[volume].tests.map((_, test) => ({ volume, test })));
    mapWithConcurrency(entries, 4, async ({ volume, test }) => {
      if (!alive) return null;
      try {
        const paper = await loadPracticePaper<PaperText>(base + "exam/" + volume + (test + 1) + ".json");
        return { volume, test, paper };
      } catch {
        return null;
      }
    }).then(results => {
      if (!alive) return;
      const loaded = results.filter((item): item is LoadedPaper => item !== null);
      const restored: Record<string, string[]> = {};
      for (const { volume, test } of loaded) {
        try {
          const value = JSON.parse(studyStore.getItem(storageKey(volume, test)) || "[]");
          if (Array.isArray(value)) restored[storageKey(volume, test)] = value;
        } catch { /* ignore damaged local practice data */ }
      }
      setExercises(loaded.flatMap(({ volume, test, paper }) => groupExercises(paper, volume, test)));
      setAnswers(restored);
      setFailedCount(results.length - loaded.length);
      setLoading(false);
    });
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (!focusedId) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    focusedCardRef.current?.focus();
    function closeOnEscape(event: KeyboardEvent) { if (event.key === "Escape") setFocusedId(null); }
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      previousFocus?.focus();
    };
  }, [focusedId]);

  const shown = exercises.filter(exercise => exercise.type === type);

  function edit(exercise: Exercise, question: number, value: string) {
    const key = storageKey(exercise.volume, exercise.test);
    const next = (answers[key] || []).slice();
    next[question - 1] = value;
    setAnswers(current => ({ ...current, [key]: next }));
    try { studyStore.setItem(key, JSON.stringify(next)); } catch { /* keep this session's answers */ }
  }

  function renderLine(line: string, exercise: Exercise) {
    const chunks = line.split(/(\{\d+\})/g);
    const key = storageKey(exercise.volume, exercise.test);
    const currentAnswers = answers[key] || [];
    const verdicts = checked.includes(exercise.id) ? grade(exercise.volume, "listening", exercise.test, currentAnswers) : [];
    return <p key={line} className={/^Questions?\b|^(Choose|Complete|Write|Match|Label|Do the following)/i.test(line) ? "italic text-slate-600" : ""}>
      {chunks.map((chunk, i) => {
        const match = chunk.match(/^\{(\d+)\}$/);
        if (!match) return <span key={i}>{chunk}</span>;
        const n = Number(match[1]);
        const options = choices(exercise.controls[n - 1] || "");
        const verdict = verdicts[n - 1];
        return <label key={i} className="mx-1 inline-flex items-center gap-1 align-middle">
          <b className="rounded bg-blue-50 px-2 py-1 text-xs text-blue-700">{n}</b>
          {options.length ? <select aria-label={"第 " + n + " 题"} value={currentAnswers[n - 1] || ""} onChange={event => edit(exercise, n, event.target.value)}
            className="max-w-40 rounded-lg border border-slate-300 bg-white px-2 py-2 text-base">
            <option value="">选择</option>{options.map(option => <option key={option}>{option}</option>)}
          </select> : <input aria-label={"第 " + n + " 题"} value={currentAnswers[n - 1] || ""} onChange={event => edit(exercise, n, event.target.value)}
            className="w-32 rounded-lg border border-slate-300 bg-white px-2 py-2 text-base" autoComplete="off" />}
          {verdict && <span className={verdict.correct ? "text-emerald-700" : "text-rose-700"}>{verdict.correct ? "✓" : "✗ " + verdict.key}</span>}
        </label>;
      })}
    </p>;
  }

  return <section className="mt-6">
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="题型分类">
      {listeningCategories.map(category => <button key={category.type} role="tab" aria-selected={type === category.type}
        onClick={() => { setType(category.type); setFocusedId(null); }} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 transition hover:border-blue-200 hover:text-blue-700 aria-selected:border-blue-600 aria-selected:bg-blue-50 aria-selected:text-blue-700">
        {category.label}<span className="ml-2 text-xs opacity-60">{exercises.filter(exercise => exercise.type === category.type).length}</span>
      </button>)}
    </div>
    {loading ? <StudyLoading /> : <>
      {failedCount > 0 && <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">有 {failedCount} 套试卷暂时无法加载，其余已录入真题仍可练习。</p>}
      {shown.length ? <div className="mt-5 space-y-4">
        {shown.map(exercise => {
          if (focusedId && focusedId !== exercise.id) return null;
          const focused = focusedId === exercise.id;
          const key = storageKey(exercise.volume, exercise.test);
          const currentAnswers = answers[key] || [];
          const score = checked.includes(exercise.id)
            ? exercise.questions.filter(question => grade(exercise.volume, "listening", exercise.test, currentAnswers)[question - 1]?.correct).length
            : null;
          return <div key={exercise.id} className={focused ? "fixed inset-0 z-50 overflow-y-auto bg-slate-950/50 p-3 sm:p-6" : ""}>
            <article ref={focused ? focusedCardRef : undefined} tabIndex={focused ? -1 : undefined} role={focused ? "dialog" : undefined} aria-modal={focused ? true : undefined} aria-label={"Questions " + exercise.questions[0] + "–" + exercise.questions.at(-1)} className={focused ? "mx-auto min-h-[calc(100dvh-1.5rem)] w-full max-w-6xl rounded-xl border border-slate-200 bg-white p-5 shadow-none outline-none sm:min-h-[calc(100dvh-3rem)] sm:p-8" : "rounded-xl border border-slate-200 bg-white p-5 shadow-sm"}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-semibold text-slate-900">Questions {exercise.questions[0]}–{exercise.questions.at(-1)}</h3>
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" onClick={() => setFocusedId(focused ? null : exercise.id)} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:text-blue-700">{focused ? "退出专注" : "专注模式"}</button>
                {!exercise.scriptOnly && <audio controls preload="none" className="h-9 max-w-full" src={base + "c" + exercise.volume + "/" + (exercise.test + 1) + "-" + exercise.part + ".mp3"} aria-label={"Questions " + exercise.questions[0] + "–" + exercise.questions.at(-1) + " 听力音频"} />}
              </div>
            </div>
            {exercise.scriptOnly && <details className="mb-4">
              <summary>本部分暂无录音，展开原文练习</summary>
              {exercise.scriptOnly.map((line, i) => <p key={i}>{line}</p>)}
            </details>}
            {exercise.type === "map" && (() => {
              const mapPath = base + "exam/" + exercise.volume + (exercise.test + 1) + "map.jpg";
              return <figure className="my-4" key="map-image">
                <a href={mapPath} target="_blank" rel="noreferrer" className="inline-block rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <img className="max-h-[28rem] max-w-full rounded-xl border border-slate-200 bg-white object-contain" src={mapPath} alt="听力地图题" loading="lazy" decoding="async" />
                </a>
                <figcaption className="mt-2 text-xs text-slate-500">点击图片可放大</figcaption>
              </figure>;
            })()}
            <div className="listening-questions">
              {exercise.lines.filter(line => line !== "@map").map((line, index) => <div key={index}>{renderLine(line, exercise)}</div>)}
              <Annotations scope={"listening-" + exercise.id} />
            </div>
            <div className="mt-4 flex justify-end border-t border-slate-100 pt-3">
              <button onClick={() => setChecked(previous => previous.includes(exercise.id) ? previous.filter(id => id !== exercise.id) : [...previous, exercise.id])}
                className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-700">{score === null ? "检查答案" : score + " / " + exercise.questions.length + " 正确"}</button>
            </div>
            </article>
          </div>;
        })}
      </div> : <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">已录入的真题中暂时没有这一题型。</div>}
    </>}
  </section>;
}
