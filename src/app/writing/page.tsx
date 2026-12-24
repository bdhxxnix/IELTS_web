import Link from "next/link";
import { TASK1_PROMPTS, TASK2_PROMPTS } from "@/lib/practice-prompts";

export const metadata = { title: "写作练习" };

export default function WritingPage() {
  return <>
    <header className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-3xl font-bold">写作练习</h1>
      <Link className="pen-link" href="/writing/practice">自由计时练习 →</Link>
    </header>
    <div className="mt-7 grid gap-6 lg:grid-cols-2">
      {[TASK1_PROMPTS, TASK2_PROMPTS].map((pool,i) => <section className="pen-card" key={i}>
        <h2>Task {i+1}　{i ? "议论文" : "图表作文"}</h2>
        <p className="mb-5 mt-2 text-sm text-slate-500">{i ? "40 分钟 · 至少 250 词" : "20 分钟 · 至少 150 词"}</p>
        {Array.from(new Set(pool.map(p=>p.contentPageUrl))).map(url=>{
          const lessons=pool.filter(p=>p.contentPageUrl===url);
          return <div className="pen-row" key={url}>
            <Link href={url}>{lessons[0].label.split(" — ")[0]}</Link>
            <div>{lessons.map(p=><Link prefetch={false} key={p.id} href={"/writing/lesson/"+p.id}>{p.label.split(" — ")[1]} →</Link>)}</div>
          </div>;
        })}
      </section>)}
    </div>
  </>;
}
