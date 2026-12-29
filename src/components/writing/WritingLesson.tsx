"use client";

import { studyStore } from "@/lib/study-store";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Lesson } from "@/lib/writing-lessons";
import { basePath } from "@/lib/utils/path";
import { countWords, generateSessionId, savePracticeSession } from "@/lib/practice-storage";
import { getChecklistForTask } from "@/lib/checklist-data";
import { EssayGrade } from "@/components/writing/EssayGrade";
import { ExamClock } from "@/components/study/ExamClock";

const stages = ["范文精读","独立构思","自己写","对照自评"];
const gp = [
  ["Sun","5,710","87%","6%"],["Mon","1,385,000","91%","4%"],["Tue","1,174,000","90%","5%"],
  ["Wed","1,218,000","91%","4%"],["Thu","1,208,000","91%","3%"],["Fri","1,173,000","91%","5%"],
];

function promptsFor({task, prompt}: Lesson) {
  if (task===1) {
    if (/maps|plans|floor plan/i.test(prompt)) return ["地点与时间","最显著的布局变化","哪些设施保留或迁移了？","按方位描述新增与拆除的设施"];
    if (/process|manufactur|formed|produced/i.test(prompt)) return ["起点和终点","总体特征与主要阶段","前半段如何变化？","后半段如何衔接？"];
    return ["对象、时间与单位","用一句话概括最显著的特征","第一组比较与关键数据","第二组比较与例外"];
  }
  const both = /discuss both/i.test(prompt);
  return ["题目要求回答哪些问题？","我的立场或核心回答",both ? "第一种观点的依据" : "第一个论点与原因","具体例子及其作用",
    both ? "第二种观点的依据" : "第二个论点或第二问的回答","如何解释并举例？","结论如何回应题目？"];
}

function analysisFor(lesson: Lesson,i:number) {
  if (lesson.task===2) {
    if (!i) return "审题与立场 · 找出作者对题目各问的回应。";
    if (i===lesson.paragraphs.length-1) return "收束 · 对照开头，作者最终做出了什么判断？";
    return "主体段 "+i+" · 找出中心句，再看作者如何用原因、例子或让步支持观点。";
  }
  if (!i) return "引入 · 对照题目，找出被改写的对象和范围。";
  const line=lesson.paragraphs[i];
  if (/^Overall/i.test(line)) return "概述 · 哪些主要特征值得单独写进概述？";
  return "细节 · 回到图中定位这一段的信息，观察作者如何组织顺序和比较。";
}

export function WritingLesson({lesson, embedded = false}: {lesson:Lesson; embedded?:boolean}) {
  const {id,task,guide,paragraphs}=lesson;
  const mode=task===1?"task1":"task2";
  const storage=guide ? "writing:"+id : "ielts:c"+id.slice(0,-3)+":writing:"+(Number(id.at(-3))-1);
  const slot=guide ? 0 : task-1;
  const planKey="writing:plan:"+id;
  const [stage,setStage]=useState(embedded ? 2 : 0);
  const [plan,setPlan]=useState<string[]>([]);
  const [essay,setEssay]=useState("");
  const [ready,setReady]=useState(false);
  const [started,setStarted]=useState(0);
  const [saved,setSaved]=useState<string>();
  const [focus,setFocus]=useState(false);
  const [error,setError]=useState(false);
  const questions=promptsFor(lesson);
  const words=countWords(essay);
  useEffect(()=>{
    try {
      const draft=JSON.parse(studyStore.getItem(storage)||"[]");
      const notes=JSON.parse(studyStore.getItem(planKey)||"[]");
      if (typeof draft?.[slot]==="string") setEssay(draft[slot]);
      if (Array.isArray(notes)) setPlan(notes);
    } catch { setError(true); }
    setReady(true);
  },[storage,slot,planKey]);

  useEffect(()=>{
    if (!focus) return;
    const previous=document.body.style.overflow;
    document.body.style.overflow="hidden";
    function escape(e: KeyboardEvent) { if (e.key==="Escape") setFocus(false); }
    window.addEventListener("keydown",escape);
    return ()=>{document.body.style.overflow=previous;window.removeEventListener("keydown",escape);};
  },[focus]);

  function saveText(value:string) {
    if (!started) setStarted(Date.now());
    setEssay(value);
    try {
      const draft=JSON.parse(studyStore.getItem(storage)||"[]");
      draft[slot]=value;
      studyStore.setItem(storage,JSON.stringify(draft));
    } catch { setError(true); }
  }

  function go(index:number) {
    if (index===2 && !started) setStarted(Date.now());
    setFocus(false);
    setStage(index);
    window.scrollTo({top:0,behavior:"instant"});
  }

  function saveSession() {
    if (saved!==essay) {
      const stored=savePracticeSession({id:generateSessionId(),date:new Date().toISOString(),taskType:mode,promptId:id,
        essayText:essay,wordCount:words,timeTakenSeconds:started ? Math.round((Date.now()-started)/1000) : 0,checklistScores:{}});
      if (stored) setSaved(essay);
      else setError(true);
    }

  }

  const prompt=<>
    {!embedded && <h2>写作题目</h2>}
    <p className="mt-4 whitespace-pre-line" lang="en">{lesson.prompt}</p>
    {lesson.images.map((image,i)=><a key={image} href={basePath(image)} target="_blank" rel="noreferrer">
      <img loading="lazy" className="mt-4 w-full rounded-lg bg-white" src={basePath(image)} alt={lesson.label+" 图 "+(i+1)}/>
    </a>)}
    {id==="table-gp-appointments" && <div className="mt-4 overflow-auto"><table className="text-sm">
      <thead><tr>{["Day","Appointments","Attended","Missed"].map(t=><th className="p-2" key={t}>{t}</th>)}</tr></thead>
      <tbody>{gp.map(row=><tr key={row[0]}>{row.map(v=><td className="p-2 text-right" key={v}>{v}</td>)}</tr>)}</tbody>
    </table></div>}
    {stage===2 && !focus && plan.some(Boolean) && <details open className="mt-6">
      <summary>我的提纲</summary>{questions.map((q,i)=>plan[i]&&<p className="mt-3 whitespace-pre-wrap" key={q}><b>{q}</b><br/>{plan[i]}</p>)}
    </details>}
    {stage===0 && guide && <Link className="pen-link mt-5 inline-block" href={guide}>查看题型讲解 →</Link>}
  </>;

  const editor = <>
    <textarea aria-label="我的作文" lang="en" rows={16} spellCheck={!focus} disabled={!ready}
      value={essay} placeholder="Write your answer here…" onChange={e=>saveText(e.target.value)}/>

  </>;

  if (embedded) return <article className={"exam writing-exercise" + (focus ? " expanded" : "")}
    aria-label={lesson.label} role={focus ? "dialog" : undefined} aria-modal={focus || undefined}>
    <header className="exam-tools flex-wrap">
      <div className="mr-auto">
        <h2 className="font-semibold text-slate-900">{lesson.label.split(/ — | · /).at(-1)}</h2>
        <p className="text-xs text-slate-500">{guide ? "专项练习" : "Cambridge " + id.slice(0,-3) + " · Test " + id.at(-3)}</p>
      </div>
      <ExamClock minutes={task === 1 ? 20 : 40} />
      <button onClick={()=>setFocus(!focus)}>{focus ? "退出专注" : "专注模式"}</button>
    </header>
    <div className="exam-work">
      <div className="exam-reference">{prompt}</div>
      <div className="exam-responses">
        <div className="mb-3 flex justify-between gap-2 text-sm text-slate-500">
          <span>我的作文</span><span>{words} / {task === 1 ? 150 : 250} 词</span>
        </div>
        {editor}
        <EssayGrade promptId={id} task={task === 1 ? 1 : 2} prompt={lesson.prompt} text={essay}
          reference={task === 1 ? paragraphs.join("\n\n") : undefined}
          checklist={getChecklistForTask(mode)} />
        {error && <p role="alert">无法保存练习进度，请在离开前复制文章。</p>}
      </div>
    </div>
    <footer className="exam-footer justify-between">
      <Link className="pen-link" prefetch={false} href={"/writing/lesson/" + id}>范文与构思 →</Link>
      <button disabled={!essay.trim() || saved === essay} onClick={()=>{
        if (!started) setStarted(Date.now());
        saveSession();
      }}>{saved === essay ? "已保存" : "保存到我的作文"}</button>
    </footer>
  </article>;

  const model=<section className="pen-card">
    <h2>{countWords(paragraphs.join(" ")) < (task===1?150:250) ? "范文选段" : "参考范文"}</h2>
    {!guide && <p className="mt-1 text-sm text-slate-500">教学示例 · 目标 Band 7–8，未经考官评分</p>}
    {lesson.tip && <p className="pen-tip">{lesson.tip}</p>}
    {paragraphs.map((p,i)=><div key={i} className="mt-5">
      {stage===0 && <p className="mb-1 text-sm font-medium text-blue-700">{analysisFor(lesson,i)}</p>}
      <p lang="en">{p}</p>
    </div>)}
  </section>;

  return <article className={focus?"pen-focus":""}>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-bold">{lesson.label}</h1>
      {stage===2 && <button className="pen-link" onClick={()=>setFocus(!focus)}>{focus?"退出专注":"专注模式"}</button>}
    </div>
    {!focus && <nav aria-label="写作步骤" className="pen-tabs">
      {stages.map((name,i)=><button key={name} aria-current={stage===i?"step":undefined} disabled={i===3&&!essay.trim()}
        onClick={()=>go(i)}>{name}</button>)}
    </nav>}
    {error && <p role="alert">无法保存练习进度，请在离开前复制文章。</p>}
    <div className="pen-columns">
      {stage===3 ? <section className="pen-card"><h2>我的作文 · {words} 词</h2>
        <p lang="en" className="my-5 whitespace-pre-wrap">{essay}</p>
        <EssayGrade promptId={id} task={task === 1 ? 1 : 2} prompt={lesson.prompt} text={essay}
          reference={task === 1 ? paragraphs.join("\n\n") : undefined}
          checklist={getChecklistForTask(mode)} />
        <button className="pen-primary mt-5" onClick={()=>go(2)}>返回修改</button>
      </section> : <section className="pen-card">{prompt}</section>}
      {(stage===0||stage===3) && model}
      {stage===1 && <section className="pen-card">
        <h2>我的提纲</h2>
        {questions.map((q,i)=><label className="mt-4 block text-sm font-medium" key={q}>{q}
          <textarea disabled={!ready} rows={2} value={plan[i]||""} onChange={e=>{
            const next=plan.slice();next[i]=e.target.value;setPlan(next);
            try { studyStore.setItem(planKey,JSON.stringify(next)); } catch { setError(true); }
          }}/>
        </label>)}
      </section>}
      {stage===2 && <section className="pen-card">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <ExamClock minutes={task===1?20:40}/><span>{words} / {task===1?150:250} 词</span>
        </div>
        {editor}
        <button className="pen-primary mt-4" disabled={!essay.trim()} onClick={()=>{saveSession();go(3);}}>批改作文</button>
      </section>}
    </div>
    {stage<2 && <div className="mt-5 flex justify-end"><button className="pen-primary" onClick={()=>go(stage+1)}>{stage?"开始写作":"开始构思"} →</button></div>}
  </article>;
}
