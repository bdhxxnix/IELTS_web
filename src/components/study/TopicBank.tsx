"use client";

import { Annotations } from "@/components/study/Annotations";

import { useEffect, useState } from "react";
import topics from "@/lib/topics.json";

export function TopicBank() {
  const [part,setPart] = useState(0);
  const [index,setIndex] = useState(0);
  const [seconds,setSeconds] = useState(0);
  const [running,setRunning] = useState(false);
  const group = topics[part];
  const topic = group[index];

  useEffect(() => {
    if (!running) return;
    const start = Date.now();
    const timer = setInterval(() => setSeconds(seconds + Math.floor((Date.now()-start)/1000)), 250);
    return () => clearInterval(timer);
    // Capture the elapsed time once when resuming.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  function change(i: number) {
    setIndex(i);
    setRunning(false);
    setSeconds(0);
  }

  return <section className="paper mb-8">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2>口语话题库 <small>2023 年 9–12 月 · 历史题</small></h2>
      <select aria-label="口语部分" value={part} onChange={e=>{setPart(+e.target.value);change(0);}}>
        {topics.map((g,i)=><option key={i} value={i}>Part {i+1} · {g.length} 个话题</option>)}
      </select>
    </div>
    <select aria-label="选择话题" className="my-4 max-w-full" value={index} onChange={e=>change(+e.target.value)}>
      {group.map((t,i)=><option key={i} value={i}>{i+1}. {t.title}</option>)}
    </select>
    <div className="mb-5 flex flex-wrap items-center gap-3">
      <strong className="tabular-nums">{String(Math.floor(seconds/60)).padStart(2,"0")}:{String(seconds%60).padStart(2,"0")}</strong>
      <button onClick={()=>setRunning(!running)}>{running?"暂停":"开始计时"}</button>
      <button onClick={()=>change(index)}>重置</button>
      <button onClick={()=>change((index+1)%group.length)}>下一话题 →</button>
    </div>
    <ol key={topic.title+part} className="enter space-y-3 rounded-2xl bg-blue-50 p-6 text-lg leading-relaxed">
      {topic.questions.map((q,i)=><li key={i} className="whitespace-pre-line">{q}</li>)}
      <Annotations scope={"speaking-" + part + "-" + index} />
    </ol>
  </section>;
}
