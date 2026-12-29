"use client";

import { EssayGrade } from "@/components/writing/EssayGrade";
import { headingOptions, makeExercises } from "@/lib/reading-groups";
import { groupExercises } from "@/lib/listening-groups";
import { studyStore } from "@/lib/study-store";

import { Annotations, clearMarks, readMarks, type Mark } from "@/components/study/Annotations";

import { StudyLoading } from "@/components/study/StudyLoading";

import { useEffect, useRef, useState } from "react";
import { ArrowsIn } from "@phosphor-icons/react/dist/csr/ArrowsIn";
import { ArrowsOut } from "@phosphor-icons/react/dist/csr/ArrowsOut";
import { TextAa } from "@phosphor-icons/react/dist/csr/TextAa";
import { books, grade, volumes, type Volume, type Skill } from "@/lib/cambridge";
import Link from "next/link";
import { loadPracticePaper } from "@/lib/practice-paper-cache";
import { ExamClock } from "./ExamClock";
import "./practice.css";

const parts = {
  listening: ["Part 1", "Part 2", "Part 3", "Part 4"],
  reading: ["Passage 1", "Passage 2", "Passage 3"],
  writing: ["Task 1", "Task 2"],
  speaking: ["Part 1–3"],
};
const minutes = { listening: 30, reading: 60, writing: 60, speaking: 14 };
const base = "/IELTS_web/";
type Transcript = Record<string, string[]>;
type PracticeAttempt = {
  completedAt: string;
  durationSeconds: number;
  missed?: number[];
  answers: string[];
  correctAnswers: string[];
  score: number;
  breakdown?: Record<string, number[]>;
  annotations?: Record<string, Mark[]>;
};

function formatDuration(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

export function Practice({ skill, references }: { skill: Skill; references?: Record<string, string> }) {
  const [volume, setVolume] = useState<Volume>(volumes[0]);
  const [test, setTest] = useState(0);
  const [focus, setFocus] = useState(false);
  const [large, setLarge] = useState(false);
  const [timerVersion, setTimerVersion] = useState(0);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!focus) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = (e: KeyboardEvent) => { if (e.key === "Escape" && !panel.current?.querySelector("dialog[open]")) setFocus(false); };
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", close);
      panel.current?.scrollIntoView({ block: "center", behavior: "instant" });
    };
  }, [focus]);

  return (
    <section id="practice" ref={panel} aria-label="剑桥雅思真题练习"
      className={`exam${focus ? " expanded" : ""}${large ? " enlarged" : ""}`}>
      <header className="exam-tools">
        <select aria-label="选择册号" value={volume} onChange={e => {
          setVolume(Number(e.target.value) as Volume);
          setTest(0);
        }}>
          {volumes.map(v => <option key={v} value={v}>Cambridge {v}</option>)}
        </select>
        <select aria-label="选择试卷" value={test} onChange={e => setTest(Number(e.target.value))}>
          {books[volume].tests.map((_,i) => <option key={i} value={i}>Test {i+1}</option>)}
        </select>
        <ExamClock key={volume+":"+test+":"+timerVersion} minutes={minutes[skill]} />
        <button aria-pressed={large} aria-label="放大文字" title="放大文字" onClick={() => setLarge(!large)}>
          <TextAa size={21}/>
        </button>
        <button aria-label={focus ? "退出专注模式" : "专注模式"} title="专注模式 · Esc 退出" onClick={() => setFocus(!focus)}>
          {focus ? <ArrowsIn size={20}/> : <ArrowsOut size={20}/>}
          <span className="wide-only">{focus ? "退出" : "专注模式"}</span>
        </button>
      </header>
      <Paper references={references} key={volume+":"+test} volume={volume} skill={skill} test={test} onRedo={() => setTimerVersion(value => value + 1)}/>
    </section>
  );
}

function Paper({volume,skill,test,onRedo,references}: {references?: Record<string, string>; volume:Volume;skill:Skill;test:number;onRedo:() => void}) {
  const [generation, setGeneration] = useState(0);
  const [part, setPart] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [marked, setMarked] = useState(false);
  const [attempts, setAttempts] = useState<PracticeAttempt[]>([]);
  const [showAttempts, setShowAttempts] = useState(false);
  const [content, setContent] = useState<Transcript>();
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [current, setCurrent] = useState(0);
  const [mobilePane, setMobilePane] = useState<"text"|"answer">(skill === "listening" ? "answer" : "text");
  const pane = useRef<HTMLDivElement>(null);
  const historyPanel = useRef<HTMLDialogElement>(null);
  const storage = "ielts:c"+volume+":"+skill+":"+test;
  const historyStorage = storage + ":history";
  const startedAt = useRef(Date.now());
  const lastSubmission = useRef<string | null>(null);
  const id = String(volume)+(test+1);
  const media = base+"c"+volume+"/";
  const section = skill[0]+(part+1);
  const ranges = skill === "reading" ? [0,13,26,40] : [0,10,20,30,40];
  const offset = ranges[part];
  const objective = skill==="reading" || skill==="listening";
  const [annotations, setAnnotations] = useState<Record<string, Mark[]>>(() => {
    if (!objective) return {};
    const scopes = parts[skill].flatMap((_, index) => {
      const name = id + skill[0] + (index + 1);
      return skill === "reading" ? [name, name + "-reference"] : [name];
    });
    return Object.fromEntries(scopes.map(scope => [scope, readMarks(scope)]));
  });
  function saveMarks(scope: string, marks: Mark[]) {
    setAnnotations(previous => ({ ...previous, [scope]: marks }));
  }
  const result = objective && marked ? grade(volume,skill,test,answers) : null;
  const essay = answers[part] || "";
  const split = skill !== "listening";
  const caption = skill === "reading" ? "原文" : "题目";
  const editor = skill === "speaking" ? "提纲" : "作答";

  useEffect(() => {
    try {
      const saved = JSON.parse(studyStore.getItem(storage) || "[]");
      if (Array.isArray(saved)) setAnswers(saved);
    } catch { /* keep this session's answers */ }
  }, [storage]);

  useEffect(() => {
    try {
      const saved = JSON.parse(studyStore.getItem(historyStorage) || "[]");
      if (Array.isArray(saved)) setAttempts(saved.slice(0, 3));
    } catch { /* ignore damaged practice history */ }
  }, [historyStorage]);

  const [reviewIndex, setReviewIndex] = useState(0);
  const [reviewPart, setReviewPart] = useState(0);
  const [scripts, setScripts] = useState<string[][]>();
  const [scriptError, setScriptError] = useState(false);
  const [scriptRetry, setScriptRetry] = useState(0);
  const review = attempts[reviewIndex];
  const reviewScope = id + skill[0] + (reviewPart + 1);
  const scriptOnly = content?.["scriptOnly" + (part + 1)];
  const reviewScriptOnly = content?.["scriptOnly" + (reviewPart + 1)];
  const transcript = reviewScriptOnly ?? scripts?.[reviewPart] ?? content?.["a" + (reviewPart + 1)];
  const audio = useRef<HTMLAudioElement>(null);

  function openHistory() {
    audio.current?.pause();
    setReviewIndex(0);
    setReviewPart(part);
    setShowAttempts(true);
  }

  useEffect(() => {
    if (!showAttempts) return;
    const dialog = historyPanel.current!;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [showAttempts]);

  useEffect(() => {
    if (!showAttempts || !review || skill !== "listening" || scripts) return;
    const controller = new AbortController();
    setScriptError(false);
    loadPracticePaper<string[][]>(base + "exam/" + id + "-audio.json")
      .then(data => { if (!controller.signal.aborted) setScripts(data); })
      .catch(() => { if (!controller.signal.aborted) setScriptError(true); });
    return () => controller.abort();
  }, [showAttempts, review, skill, scripts, id, scriptRetry]);

  useEffect(() => {
    const controller = new AbortController();
    loadPracticePaper<Transcript>(base + "exam/" + id + ".json")
      .then(data => { if (!controller.signal.aborted) setContent(data); })
      .catch(() => { if (!controller.signal.aborted) setError(true); });
    return () => controller.abort();
  }, [id,retry]);

  function edit(index: number, value: string) {
    const next = answers.slice();
    next[index] = value;
    setAnswers(next);
    setMarked(false);
    lastSubmission.current = null;
    try { studyStore.setItem(storage, JSON.stringify(next)); }
    catch { /* keep this session's answers */ }
  }

  function redo() {
    setAnswers([]);
    setPart(0);
    setCurrent(0);
    setMarked(false);
    setShowAttempts(false);
    setMobilePane(skill === "listening" ? "answer" : "text");
    startedAt.current = Date.now();
    lastSubmission.current = null;
    Object.keys(annotations).forEach(clearMarks);
    setAnnotations({});
    setGeneration(value => value + 1);
    onRedo();
    try { studyStore.removeItem(storage); }
    catch { /* keep the in-memory reset */ }
  }

  function checkAnswers() {
    const submission = JSON.stringify({ answers, annotations });
    if (!marked && objective && lastSubmission.current !== submission) {
      const graded = grade(volume, skill as "listening" | "reading", test, answers);
      const groups = skill === "reading" ? makeExercises(content!, volume, test) : groupExercises(content!, volume, test);
      const breakdown: Record<string, number[]> = {};
      for (const group of groups) {
        const totals = breakdown[group.type] ??= [0, 0];
        for (const n of group.questions) {
          if (graded[n - 1]?.correct) totals[0]++;
          totals[1]++;
        }
      }
      const attempt: PracticeAttempt = {
        breakdown,
        missed: graded.flatMap((item, i) => item.correct ? [] : [i + 1]),
        annotations,
        completedAt: new Date().toISOString(),
        durationSeconds: Math.max(0, Math.floor((Date.now() - startedAt.current) / 1000)),
        answers: Array.from({ length: 40 }, (_, index) => answers[index] || ""),
        correctAnswers: graded.map(item => item.key),
        score: graded.filter(item => item.correct).length,
      };
      const next = [attempt, ...attempts].slice(0, 3);
      setAttempts(next);
      lastSubmission.current = submission;
      try {
        studyStore.setItem(historyStorage, JSON.stringify(next));
        studyStore.setItem("score:" + storage, JSON.stringify(next.map(({ score, completedAt, breakdown }) =>
          ({ score, completedAt, breakdown }))));
        studyStore.setItem("detail:" + storage, JSON.stringify(next.map(({ completedAt, durationSeconds, missed }) =>
          ({ completedAt, durationSeconds, missed }))));
      }
      catch { /* keep this session's history visible */ }
    }
    setMobilePane("answer");
    setMarked(!marked);
  }

  function jump(index: number) {
    setCurrent(index);
    setMobilePane("answer");
    requestAnimationFrame(() => {
      const el = pane.current?.querySelector<HTMLElement>('[data-answer="'+index+'"]');
      if (!el || !pane.current) return;
      const box = pane.current;
      box.scrollTop += el.getBoundingClientRect().top - box.getBoundingClientRect().top - box.clientHeight * .28;
      el.focus({preventScroll:true});
    });
  }

  // The transcription uses one-based {question} markers. The stored answers are zero-based.
  function field(n: number) {
    if (!objective) return null;
    const i = n-1;
    const verdict = result?.[i];
    const type = content?.[skill+"Controls"][i];
    const options = type === "true" ? ["TRUE", "FALSE", "NOT GIVEN"]
      : type === "yes" ? ["YES", "NO", "NOT GIVEN"]
      : type?.startsWith("roman") ? headingOptions(type)
      : type ? "ABCDEFGHIJK".slice(0, type.charCodeAt(0)-64).split("") : null;
    const props = {
      "aria-label": "第 "+n+" 题", "data-answer": i, value: answers[i] || "",
      onFocus: () => setCurrent(i),
      onChange: (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement>) => edit(i,e.target.value),
    };
    return <span key={n} className="exam-field" data-grade={verdict ? (verdict.correct ? "right" : "wrong") : undefined}>
      <span className="field-control"><b>{n}</b>
        {options ? <select {...props}>
          <option value="">—</option>
          {options.map(v => <option key={v}>{v}</option>)}
          {props.value && !options.includes(props.value) && <option>{props.value}</option>}
        </select> : <input {...props} spellCheck={false} autoComplete="off" autoCapitalize="none"
          onKeyDown={e => { if (e.key==="Enter" && n<ranges[part+1]) jump(n); }}/>}
      </span>
      {verdict && <small>{verdict.correct ? "✓" : "✗ "+verdict.key}</small>}
    </span>;
  }

  function renderText(lines: string[], attempt?: PracticeAttempt) {
    const verdicts = attempt && objective ? grade(volume, skill, test, attempt.answers) : null;
    function answer(n: number) {
      if (!attempt) return field(n);
      const correct = verdicts?.[n-1]?.correct;
      return <span className="review-answer" key={n} data-correct={correct}>
        <b>{n} {correct ? "✓" : "✗"}</b>
        <span>你的答案　{attempt.answers[n-1] || "未作答"}</span>
        <span>正确答案　{attempt.correctAnswers[n-1]}</span>
      </span>;
    }
    // Only bind a contiguous option list to the question immediately above it.
    // Matching exercises keep their shared list and individual selectors.
    let targets: number[] = [];
    let choiceEnd = -1;
    return lines.map((line,j) => {
      if (line.startsWith("@")) {
        const chart = line === "@chart";
        const names = chart ? (id==="202" ? [id,id+"b"] : [id]) : [id + (line === "@diagram" ? "diagram" : "map")];
        return names.map(name => <a key={name} target="_blank" rel="noreferrer" href={base+"exam/"+name+".jpg"}>
          <img className="exam-diagram" src={base+"exam/"+name+".jpg"} alt={chart?"写作图表，点击放大":line === "@diagram" ? "阅读示意图，点击放大" : "听力地图，点击放大"} loading="lazy" decoding="async"/>
        </a>);
      }
      const title = /^(Questions? \d|PART [123]|WRITING TASK)/.test(line);
      const markers = Array.from(line.matchAll(/\{(\d+)\}/g), m => Number(m[1])-1);
      if (title || markers.length) targets = markers;
      if (objective && targets.length && /^A[. ]/.test(line)) {
        const last = content?.[skill+"Controls"][targets[0]];
        const size = last ? last.charCodeAt(0)-64 : 0;
        if (size >= 3 && size <= 5 && Array.from({length:size}, (_,i) =>
          lines[j+i]?.startsWith(String.fromCharCode(65+i)+" ") ||
          lines[j+i]?.startsWith(String.fromCharCode(65+i)+".")
        ).every(Boolean)) choiceEnd = j + size;
      }
      if (j < choiceEnd && targets.length) {
        const letter = line[0];
        const option = line.slice(1).replace(/^[. ]+/, "");
        if (attempt) return <p className="exam-choice" key={j}><b className="mr-2">{letter}</b>{option}</p>;
        const indices = targets;
        const selected = indices.find(i => answers[i]?.toUpperCase() === letter);
        return <button key={j} className="exam-option" aria-pressed={selected !== undefined} onClick={() => {
          if (window.getSelection()?.toString().trim()) return;
          const i = selected ?? indices.find(i => !answers[i]) ??
            (indices.includes(current) ? current : indices[indices.length-1]);
          edit(i, selected === undefined ? letter : "");
          setCurrent(i);
        }}><b>{letter}</b>{option}</button>;
      }
      const type = title ? "exam-heading" : /^(Write |Choose |Complete |You should |Do the following|Match |Label |NB )/.test(line)
        ? "exam-instruction" : /^[A-J][. ]/.test(line) ? "exam-choice" : "";
      return <p className={type} key={j}>
        {line.split(/(\{\d+\})/g).map(text => /^\{\d+\}$/.test(text) ? answer(Number(text.slice(1,-1))) : text)}
      </p>;
    });
  }

  return <>
    <div className="exam-sections">
      {parts[skill].map((label,i) => <button key={label} aria-pressed={i===part} onClick={() => {
        setPart(i);
        setCurrent(ranges[i]);
        setMobilePane(skill === "listening" ? "answer" : "text");
      }}>{label}</button>)}
      {skill === "writing" && <Link className="pen-link ml-auto whitespace-nowrap" href={"/writing/lesson/"+id+"-"+(part+1)}>范文与构思</Link>}
    </div>
    {objective && <div className="exam-attempt-tools">
      <button type="button" onClick={redo}>重做</button>
      <button type="button" aria-haspopup="dialog" disabled={!content} onClick={openHistory}>
        做题记录{attempts.length ? `（${attempts.length}）` : ""}
      </button>
    </div>}
    {objective && showAttempts && <dialog ref={historyPanel} className="exam-history" aria-label="做题记录"
      onCancel={() => setShowAttempts(false)} onClick={e => { if (e.target === e.currentTarget) setShowAttempts(false); }}>
      <div className="review-shell">
        <header className="review-header">
          <h3>做题记录</h3>
          {review && <select aria-label="选择练习记录" value={reviewIndex} onChange={e => setReviewIndex(Number(e.target.value))}>
            {attempts.map((entry, i) => <option key={i} value={i}>
              {i === 0 ? "最近一次" : "倒数第 " + (i + 1) + " 次"} · {new Date(entry.completedAt).toLocaleString("zh-CN", {hour12:false})}
            </option>)}
          </select>}
          {review && <span>用时 {formatDuration(review.durationSeconds)}　<strong>{review.score} / 40</strong></span>}
          <button type="button" onClick={() => setShowAttempts(false)}>关闭</button>
        </header>
        {!review ? <p className="p-6">批改后可查看最近三次练习。</p> : <>
          <div className="review-parts">
            {parts[skill].map((label, i) => <button key={label} aria-pressed={i === reviewPart}
              onClick={() => setReviewPart(i)}>{label}</button>)}
            {skill === "listening" && !reviewScriptOnly && <audio key={reviewPart} controls preload="none" aria-label="复听原音"
              src={media + (test+1) + "-" + (reviewPart+1) + ".mp3"} />}
          </div>
          <div className="review-columns" key={reviewIndex + "-" + reviewPart}>
            <section tabIndex={0} aria-label="原题与答案">
              <h4>原题与答案</h4>
              {content && renderText(content[skill[0] + (reviewPart + 1)], review)}
              <Annotations scope={reviewScope} initial={review.annotations?.[reviewScope] ?? []} readOnly />
            </section>
            <section tabIndex={0} aria-label={skill === "reading" ? "阅读原文" : "听力原文"}>
              <h4>{skill === "reading" ? "阅读原文" : "听力原文"}</h4>
              {skill === "listening" && !transcript && (scriptError
                ? <button onClick={() => setScriptRetry(n => n+1)}>原文加载失败，点击重试</button> : <StudyLoading label="正在加载原文" />)}
              {(skill === "reading" ? content?.["r" + (reviewPart+1) + "a"] : transcript)?.map((line,i) =>
                <p lang="en" key={i}>{line}</p>)}
              {skill === "reading" && <Annotations scope={reviewScope + "-reference"}
                initial={review.annotations?.[reviewScope + "-reference"] ?? []} readOnly />}
              {skill === "listening" && volume === 20 && transcript && <p>部分原文可能省略了结尾，请以录音为准。</p>}
            </section>
          </div>
        </>}
      </div>
    </dialog>}
    {skill === "listening" && scriptOnly && <details>
      <summary>本部分暂无录音，展开原文练习</summary>
      {scriptOnly.map((line, i) => <p key={i}>{line}</p>)}
    </details>}
    {skill==="listening" && content && !scriptOnly && <audio ref={audio} key={part} controls aria-label="听力原音" preload="metadata" src={media+(test+1)+"-"+(part+1)+".mp3"}/>}
    {split && <div className="exam-mobile-tabs">
      <button aria-pressed={mobilePane==="text"} onClick={() => setMobilePane("text")}>{caption}</button>
      <button aria-pressed={mobilePane==="answer"} onClick={() => setMobilePane("answer")}>{editor}</button>
    </div>}
    <div key={section + "-" + generation} className={"exam-work "+(split ? "two-panes" : "")} data-show={mobilePane}>
      {split && <div key="reference" className="exam-reference" tabIndex={0} aria-label={caption} lang="en">
        {content && (skill==="reading"
          ? content[section+"a"].map((paragraph,i) => i===0 ? <h2 key={i}>{paragraph}</h2> : <p key={i}>{paragraph}</p>)
          : renderText(content[section]))}
        {content && <Annotations scope={id + section + "-reference"}
          initial={annotations[id + section + "-reference"]} onChange={objective ? saveMarks : undefined} />}
      </div>}
      <div key="answers" className="exam-responses" ref={pane} lang="en">
        {!content ? (error ? <button onClick={() => {setError(false); setRetry(retry+1);}}>加载失败，重新加载</button> : <StudyLoading />)
          : objective ? <>{renderText(content[section])}<Annotations scope={id + section} initial={annotations[id + section]} onChange={saveMarks} /></> :
          <textarea aria-label="练习草稿" placeholder={skill==="writing"?"Write your response here…":"Note your key ideas here…"}
            spellCheck={false} value={essay} onChange={e=>edit(part,e.target.value)}/>}
        {content && skill === "writing" && <EssayGrade promptId={id + "-" + (part + 1)} reference={references?.[id]} key={id + section} text={essay} task={part === 0 ? 1 : 2} prompt={content[section].join(" ")} />}
      </div>
    </div>
    {skill === "listening" && marked && attempts.length > 0 && <button onClick={openHistory}>查看听力原文</button>}
    <footer className="exam-footer">
      {objective && <div className="exam-numbers" aria-label="题号导航">
        {Array.from({length:ranges[part+1]-offset},(_,i) => {
          const n=offset+i;
          return <button key={n} aria-label={"定位第 "+(n+1)+" 题"} aria-current={current===n}
            data-state={result ? result[n].correct?"right":"wrong" : answers[n]?.trim()?"done":"empty"}
            onClick={()=>jump(n)}>{n+1}</button>;
        })}
      </div>}
      <div className="exam-status" aria-live="polite">
        {objective ? result ? "全卷 "+result.filter(v=>v.correct).length+"/40（含未填）" :
          "已答 "+answers.filter(v=>v?.trim()).length+" / 40" : (essay.match(/\S+/g)?.length||0)+" 词"}
      </div>
      {objective && <button className="exam-grade" disabled={!content} onClick={checkAnswers}>{marked?"收起答案":"批改答案"}</button>}
    </footer>
  </>;
}
