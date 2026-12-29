"use client";

import { studyStore } from "@/lib/study-store";

import { Annotations } from "@/components/study/Annotations";

import { StudyLoading } from "@/components/study/StudyLoading";

import { useEffect, useRef, useState } from "react";
import { books, grade, volumes, type Volume } from "@/lib/cambridge";
import { loadPracticePaper, mapWithConcurrency } from "@/lib/practice-paper-cache";
import "@/components/study/practice.css";

type PaperText = Record<string, string[]>;
type ReadingType = "completion" | "judgement" | "choice" | "matching" | "short-answer";
import { headingOptions, makeExercises, type Exercise } from "@/lib/reading-groups";
type LoadedPaper = { volume: Volume; test: number; paper: PaperText };

const base = "/IELTS_web/";
const categories: { type: ReadingType; label: string; description: string }[] = [
  { type: "completion", label: "填空题", description: "从原文中提取词语或数字，完成句子、表格和摘要。" },
  { type: "judgement", label: "判断题", description: "判断陈述与原文的关系，区分错误信息和未提及信息。" },
  { type: "choice", label: "选择题", description: "根据题干回到原文定位证据，排除相近选项。" },
  { type: "matching", label: "匹配题", description: "在段落、观点或特征之间建立对应关系。" },
  { type: "short-answer", label: "简答题", description: "依据原文用限定字数作答，注意答案形式和拼写。" },
];
const storageKey = (volume: Volume, test: number) => "ielts:reading-type:" + volume + ":" + test;

function optionsFor(code: string) {
  if (code === "true") return ["TRUE", "FALSE", "NOT GIVEN"];
  if (code === "yes") return ["YES", "NO", "NOT GIVEN"];
  if (code?.startsWith("roman")) return headingOptions(code);
  if (code) return Array.from({ length: code.charCodeAt(0) - 64 }, (_, index) => String.fromCharCode(65 + index));
  return [];
}

export function ReadingTypePractice() {
  const [type, setType] = useState<ReadingType>("completion");
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [checked, setChecked] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [failedCount, setFailedCount] = useState(0);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [mobilePane, setMobilePane] = useState<"text" | "answer">("text");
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
          const saved = JSON.parse(studyStore.getItem(storageKey(volume, test)) || "[]");
          if (Array.isArray(saved)) restored[storageKey(volume, test)] = saved;
        } catch { /* ignore damaged local practice data */ }
      }
      setExercises(loaded.flatMap(({ volume, test, paper }) => makeExercises(paper, volume, test)));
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

  function renderLine(line: string, exercise: Exercise, lineIndex: number) {
    if (line === "@diagram") {
      const url = base + "exam/" + exercise.volume + (exercise.test + 1) + "diagram.jpg";
      return <a key={lineIndex} href={url} target="_blank" rel="noreferrer">
        <img className="exam-diagram" src={url} alt="阅读示意图，点击放大" loading="lazy" decoding="async" />
      </a>;
    }
    const key = storageKey(exercise.volume, exercise.test);
    const currentAnswers = answers[key] || [];
    const verdicts = checked.includes(exercise.id) ? grade(exercise.volume, "reading", exercise.test, currentAnswers) : [];
    const chunks = line.split(/(\{\d+\})/g);
    const heading = /^Questions?\b/i.test(line);
    const instruction = /^(Choose|Complete|Write|Match|Label|Do the following|Answer)/i.test(line);
    return <p key={lineIndex} className={heading ? "exam-heading" : instruction ? "exam-instruction" : ""}>
      {chunks.map((chunk, index) => {
        const match = chunk.match(/^\{(\d+)\}$/);
        if (!match) return <span key={index}>{chunk}</span>;
        const question = Number(match[1]);
        const choices = optionsFor(exercise.controls[question - 1] || "");
        const verdict = verdicts[question - 1];
        return <span key={index} className="exam-field" data-grade={verdict ? (verdict.correct ? "right" : "wrong") : undefined}>
          <span className="field-control">
            <b>{question}</b>
            {choices.length
              ? <select aria-label={"第 " + question + " 题"} value={currentAnswers[question - 1] || ""}
                  onChange={event => edit(exercise, question, event.target.value)}>
                  <option value="">—</option>{choices.map(choice => <option key={choice}>{choice}</option>)}
                  {currentAnswers[question - 1] && !choices.includes(currentAnswers[question - 1]) && <option>{currentAnswers[question - 1]}</option>}
                </select>
              : <input aria-label={"第 " + question + " 题"} value={currentAnswers[question - 1] || ""}
                  onChange={event => edit(exercise, question, event.target.value)}
                  spellCheck={false} autoComplete="off" autoCapitalize="none" />}
          </span>
          {verdict && <small>{verdict.correct ? "✓" : "✗ " + verdict.key}</small>}
        </span>;
      })}
    </p>;
  }

  return <section className="mt-6">
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="阅读题型">
      {categories.map(category => <button key={category.type} role="tab" aria-selected={type === category.type}
        onClick={() => { setType(category.type); setFocusedId(null); }}
        className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 transition hover:border-blue-200 hover:text-blue-700 aria-selected:border-blue-600 aria-selected:bg-blue-50 aria-selected:text-blue-700">
        {category.label}<span className="ml-2 text-xs opacity-60">{exercises.filter(exercise => exercise.type === category.type).reduce((sum, exercise) => sum + exercise.questions.length, 0)}</span>
      </button>)}
    </div>
    <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-500">{categories.find(category => category.type === type)?.description}</p>
    {loading ? <StudyLoading /> : <>
      {failedCount > 0 && <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">有 {failedCount} 套试卷暂时无法加载，其余已录入真题仍可练习。</p>}
      {shown.length ? <div className="mt-5 space-y-5">
        {shown.map(exercise => {
          if (focusedId && focusedId !== exercise.id) return null;
          const focused = focusedId === exercise.id;
          const key = storageKey(exercise.volume, exercise.test);
          const currentAnswers = answers[key] || [];
          const result = checked.includes(exercise.id) ? grade(exercise.volume, "reading", exercise.test, currentAnswers) : null;
          const score = result ? exercise.questions.filter(question => result[question - 1]?.correct).length : null;
          return <article key={exercise.id} ref={focused ? focusedCardRef : undefined} tabIndex={focused ? -1 : undefined}
            role={focused ? "dialog" : undefined} aria-modal={focused ? true : undefined}
            aria-label={"Cambridge " + exercise.volume + " Test " + (exercise.test + 1) + " Passage " + exercise.part}
            className={"exam" + (focused ? " expanded" : "")}>
            <header className="exam-tools justify-between">
              <div>
                <h2 className="font-semibold text-slate-900">Cambridge {exercise.volume} · Test {exercise.test + 1}</h2>
                <p className="text-xs text-slate-500">Passage {exercise.part} · Questions {exercise.questions[0]}–{exercise.questions.at(-1)}</p>
              </div>
              <button type="button" onClick={() => setFocusedId(focused ? null : exercise.id)}
                aria-label={focused ? "退出专注模式" : "专注模式"} title="专注模式 · Esc 退出">
                {focused ? "退出专注" : "专注模式"}
              </button>
            </header>
            <nav className="exam-mobile-tabs" aria-label="练习面板">
              <button type="button" aria-pressed={mobilePane === "text"} onClick={() => setMobilePane("text")}>阅读原文</button>
              <button type="button" aria-pressed={mobilePane === "answer"} onClick={() => setMobilePane("answer")}>对应题目</button>
            </nav>
            <div className="exam-work two-panes" data-show={mobilePane}>
              <div className="exam-reference" tabIndex={0} aria-label={"Passage " + exercise.part + " 原文"} lang="en">
                {exercise.passage.map((paragraph, index) => index === 0
                  ? <h2 key={index}>{paragraph}</h2>
                  : <p key={index}>{paragraph}</p>)}
                <Annotations scope={"reading-passage-" + exercise.id} />
              </div>
              <div className="exam-responses" aria-label="对应题目" lang="en">
                {exercise.lines.map((line, index) => renderLine(line, exercise, index))}
                <Annotations scope={"reading-" + exercise.id} />
              </div>
            </div>
            <footer className="exam-footer">
              <div className="exam-status" aria-live="polite">
                {score === null ? "已作答 " + exercise.questions.filter(question => currentAnswers[question - 1]?.trim()).length + " / " + exercise.questions.length
                  : "本组正确 " + score + " / " + exercise.questions.length}
              </div>
              <button type="button" className="exam-grade"
                onClick={() => setChecked(current => current.includes(exercise.id) ? current : [...current, exercise.id])}>
                {score === null ? "检查答案" : "重新检查"}
              </button>
            </footer>
          </article>;
        })}
      </div> : <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">已录入的真题中暂时没有这一题型。</div>}
    </>}
  </section>;
}
