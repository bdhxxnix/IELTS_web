"use client";

import { studyStore } from "@/lib/study-store";

import { Annotations } from "@/components/study/Annotations";

import { useEffect, useState } from "react";

const examples = [
  ["教育","acquire skills","习得技能","Placements help students ___ that lectures alone cannot teach."],
  ["科技","bridge the digital divide","缩小数字鸿沟","Affordable internet access can help ___ between rural and urban schools."],
  ["环境","phase out fossil fuels","逐步淘汰化石燃料","Reliable public transport can help governments ___ without isolating rural residents."],
  ["政府","allocate resources","分配资源","Local councils must ___ according to the needs of each neighbourhood."],
  ["健康","pose a health risk","构成健康风险","Poorly ventilated rooms can ___ to factory workers."],
  ["犯罪","reintegrate into society","重新融入社会","Stable housing helps former prisoners ___ after release."],
  ["经济","boost productivity","提高生产效率","Better training can ___ without extending the working week."],
  ["工作","acquire transferable skills","掌握可迁移技能","Part-time jobs enable students to ___ such as negotiation."],
  ["社会","reduce inequality","减少不平等","Access to affordable childcare can ___ by enabling more parents to work."],
  ["文化","preserve local traditions","保护地方传统","Community theatres can ___ by staging plays in regional dialects."],
  ["全球化","enter overseas markets","进入海外市场","Online platforms allow small firms to ___ at relatively little cost."],
  ["媒体","shape public opinion","影响公众看法","The images selected by editors can ___ about a conflict."],
  ["城市化","ease housing shortages","缓解住房短缺","Converting empty offices into flats could ___ in city centres."],
  ["家庭","share caring responsibilities","分担照护责任","Flexible hours allow parents to ___ more evenly."],
  ["交通","relieve congestion","缓解拥堵","Frequent suburban trains could ___ on major roads."],
  ["动物","protect natural habitats","保护自然栖息地","Conservation programmes must ___ if released animals are to survive."],
  ["旅游","support local livelihoods","维持当地生计","Visitors who hire local guides help ___ in remote areas."],
  ["科学","fund basic research","资助基础研究","Universities should ___ even when commercial applications are uncertain."],
];

type Topic = {name:string;words:string;collocations:string};

export function TopicPractice({topics}: {topics:Topic[]}) {
  const [ready,setReady]=useState(false);
  const [index,setIndex]=useState(0);
  const [answer,setAnswer]=useState("");
  const [checked,setChecked]=useState(false);
  const [notes,setNotes]=useState<Record<string,string>>({});
  const [topic,phrase,translation,sentence]=examples[index];
  const bank=topics.find(t=>t.name.startsWith(topic));
  const right=answer.trim().toLowerCase().replace(/\s+/g," ")===phrase;

  useEffect(()=>{
    try { setNotes(JSON.parse(studyStore.getItem("writing:sentences")||"{}")||{}); } catch {}
    setReady(true);
  },[]);

  function choose(i:number) {
    setIndex(i);
    setAnswer("");
    setChecked(false);
  }

  return <>
    <nav aria-label="词汇话题" className="pen-tabs">
      {examples.map(([title],i)=><button key={title} aria-current={index===i?"true":undefined} onClick={()=>choose(i)}>{title}</button>)}
    </nav>
    <div className="pen-columns">
      <form className="pen-card" onSubmit={e=>{e.preventDefault();setChecked(true);}}>
        <h2>{topic} · 搭配填空</h2>
        <p className="my-4" lang="en">{sentence.replace("___",checked?phrase:"________")}<Annotations scope={"vocabulary-" + topic + "-" + checked} /></p>
        <label>{translation}<input disabled={!ready} type="text" autoComplete="off" value={answer} onChange={e=>{setAnswer(e.target.value);setChecked(false);}}/></label>
        <p className="mt-3" role="status">{checked && (right?"正确！":"参考搭配　"+phrase)}</p>
        <div className="mt-4 flex justify-between"><button disabled={!ready} className="pen-primary">检查答案</button>
          <button className="pen-link" type="button" onClick={()=>choose((index+1)%examples.length)}>下一话题 →</button>
        </div>
        <details className="mt-5" key={topic}><summary>查看搭配与例句</summary>
          <p className="mt-3">{phrase} · {translation}</p><p lang="en">{sentence.replace("___",phrase)}</p>
          {bank&&<><p className="mt-4">核心词汇</p><p>{bank.words}</p><p className="mt-4">常用搭配</p><p>{bank.collocations}</p></>}
          <Annotations scope={"vocabulary-details-" + topic} />
        </details>
      </form>
      <section className="pen-card">
        <h2>我的例句</h2>
        <p className="my-3">用这个搭配写一句话，再补充原因或具体例子。</p>
        <textarea disabled={!ready} aria-label="我的例句" rows={6} lang="en" value={notes[topic]||""} onChange={e=>{
          const next={...notes,[topic]:e.target.value};
          setNotes(next);
          try {studyStore.setItem("writing:sentences",JSON.stringify(next));} catch {}
        }}/>
      </section>
    </div>
  </>;
}
