"use client";

import { EssayFeedback } from "@/components/writing/EssayGrade";
import Link from "next/link";
import { useEffect, useState } from "react";
import { loadPracticeHistory, type PracticeSession } from "@/lib/practice-storage";
import { TASK1_PROMPTS,TASK2_PROMPTS } from "@/lib/practice-prompts";

export default function HistoryPage() {
  const [items,setItems]=useState<PracticeSession[]>([]);
  useEffect(()=>setItems(loadPracticeHistory().slice().reverse()),[]);
  return <>
    <h1 className="mb-6 text-3xl font-bold">我的作文</h1>
    {!items.length && <Link className="pen-link" href="/writing">还没有提交的作文，去选一道题 →</Link>}
    {items.map(item=>{
      const title=[...TASK1_PROMPTS,...TASK2_PROMPTS].find(p=>p.id===item.promptId)?.label ??
        "Cambridge "+item.promptId.slice(0,-3)+" · Test "+item.promptId.at(-3)+" · Task "+item.promptId.at(-1);
      return <details className="pen-card mb-3" key={item.id}>
        <summary>{title}　<span className="text-sm font-normal">{new Date(item.date).toLocaleString("zh-CN")} · {item.wordCount} 词</span></summary>
        <p lang="en" className="my-5 whitespace-pre-wrap">{item.essayText}</p>
        {item.assessment && <EssayFeedback task={item.taskType === "task1" ? 1 : 2} result={item.assessment} />}
        <Link className="pen-link" href={"/writing/lesson/"+item.promptId}>查看题目与范文 →</Link>
      </details>;
    })}
  </>;
}
