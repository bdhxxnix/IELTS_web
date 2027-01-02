"use client";

import { studyStore } from "@/lib/study-store";

import "@/components/study/practice.css";
import { Annotations, clearMarks } from "@/components/study/Annotations";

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
  const [generation, setGeneration] = useState<Record<string, number>>({});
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

  function redo(exercise: Exercise, article: HTMLElement) {
    const key = storageKey(exercise.volume, exercise.test);
    const next = (answers[key] || []).slice();
    for (const n of exercise.questions) next[n - 1] = "";
    setAnswers(previous => ({ ...previous, [key]: next }));
    setChecked(previous => previous.filter(id => id !== exercise.id));
    clearMarks("listening-" + exercise.id);
    setGeneration(previous => ({ ...previous, [exercise.id]: (previous[exercise.id] || 0) + 1 }));
    try { studyStore.setItem(key, JSON.stringify(next)); } catch { /* Session only. */ }
    const audio = article.querySelector("audio");
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    article.scrollIntoView({ block: "start" });
  }

  function jump(article: HTMLElement, question: number) {
    const field = article.querySelector<HTMLElement>('[data-question="' + question + '"]');
    field?.focus({ preventScroll: true });
    field?.scrollIntoView({ block: "center" });
  }

  function renderLine(line: string, exercise: Exercise, verdicts: ReturnType<typeof grade>) {
    const chunks = line.split(/(\{\d+\})/g);
    const key = storageKey(exercise.volume, exercise.test);
    const currentAnswers = answers[key] || [];
    return <p key={line} className={/^Questions?\b|^(Choose|Complete|Write|Match|Label|Do the following)/i.test(line) ? "italic text-slate-600" : ""}>
      {chunks.map((chunk, i) => {
        const match = chunk.match(/^\{(\d+)\}$/);
        if (!match) return <span key={i}>{chunk}</span>;
        const n = Number(match[1]);
        const options = choices(exercise.controls[n - 1] || "");
        const verdict = verdicts[n - 1];
        const props = {
          "aria-label": "第 " + n + " 题", "data-question": n,
          value: currentAnswers[n - 1] || "",
          onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => edit(exercise, n, event.target.value),
        };
        return <span key={i} className="exam-field" data-grade={verdict ? (verdict.correct ? "right" : "wrong") : undefined}>
          <span className="field-control"><b>{n}</b>
            {options.length ? <select {...props}>
              <option value="">—</option>{options.map(option => <option key={option}>{option}</option>)}
            </select> : <input {...props} spellCheck={false} autoComplete="off" autoCapitalize="none"
              onKeyDown={event => {
                if (event.key === "Enter" && exercise.questions.includes(n + 1)) jump(event.currentTarget.closest("article")!, n + 1);
              }} />}
          </span>
          {verdict && <small>{verdict.correct ? "✓" : "✗ " + verdict.key}</small>}
        </span>;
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
          const marked = checked.includes(exercise.id);
          const verdicts = marked ? grade(exercise.volume, "listening", exercise.test, currentAnswers) : [];
          const count = exercise.questions.filter(n => marked ? verdicts[n - 1]?.correct : currentAnswers[n - 1]?.trim()).length;
          return <div key={exercise.id} className={focused ? "fixed inset-0 z-50 overflow-y-auto bg-slate-950/50 p-3 sm:p-6" : ""}>
            <article data-listening-card="" ref={focused ? focusedCardRef : undefined} tabIndex={focused ? -1 : undefined} role={focused ? "dialog" : undefined} aria-modal={focused ? true : undefined} aria-label={"Questions " + exercise.questions[0] + "–" + exercise.questions.at(-1)} className={focused ? "mx-auto min-h-[calc(100dvh-1.5rem)] w-full max-w-6xl rounded-xl border border-slate-200 bg-white p-5 shadow-none outline-none sm:min-h-[calc(100dvh-3rem)] sm:p-8" : "rounded-xl border border-slate-200 bg-white p-5 shadow-sm"}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-semibold text-slate-900">Questions {exercise.questions[0]}–{exercise.questions.at(-1)}</h3>
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700"
                  onClick={event => redo(exercise, event.currentTarget.closest("article")!)}>重做</button>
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
            <div key={generation[exercise.id] || 0} className="listening-questions">
              {exercise.lines.filter(line => line !== "@map").map((line, index) => <div key={index}>{renderLine(line, exercise, verdicts)}</div>)}
              <Annotations scope={"listening-" + exercise.id} />
            </div>
            <footer className="exam-footer mt-4">
              <div className="exam-numbers" aria-label="题号导航">
                {exercise.questions.map(n => <button key={n} type="button" aria-label={"定位第 " + n + " 题"}
                  data-state={marked ? verdicts[n - 1]?.correct ? "right" : "wrong" : currentAnswers[n - 1]?.trim() ? "done" : "empty"}
                  onClick={event => jump(event.currentTarget.closest("article")!, n)}>{n}</button>)}
              </div>
              <div className="exam-status" aria-live="polite">{marked ? "答对 " : "已答 "}{count} / {exercise.questions.length}</div>
              <button type="button" className="exam-grade rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white"
                onClick={() => setChecked(previous => marked ? previous.filter(id => id !== exercise.id) : [...previous, exercise.id])}>
                {marked ? "收起答案" : "批改答案"}
              </button>
            </footer>
            </article>
          </div>;
        })}
      </div> : <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">已录入的真题中暂时没有这一题型。</div>}
    </>}
  </section>;
}
