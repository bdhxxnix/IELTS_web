import { Flight } from "@/components/home/Flight";
import { LinkProgress } from "@/components/layout/LinkProgress";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { BookOpen } from "@phosphor-icons/react/dist/ssr/BookOpen";
import { Headphones } from "@phosphor-icons/react/dist/ssr/Headphones";
import { Microphone } from "@phosphor-icons/react/dist/ssr/Microphone";
import { PenNib } from "@phosphor-icons/react/dist/ssr/PenNib";
import { books } from "@/lib/cambridge";

const paperCount = Object.values(books).reduce((total, volume) => total + volume.tests.length, 0);

const courses = [
  { slug: "listening", title: "听力", Icon: Headphones, detail: "原声听力 · 王陆语料库听写", color: "#2f56cf", tint: "#e4ebff" },
  { slug: "reading", title: "阅读", Icon: BookOpen, detail: "学术文章 · 分篇答题与批改", color: "#08765e", tint: "#d9f5ec" },
  { slug: "writing", title: "写作", Icon: PenNib, detail: "图表分析 · 议论文与范文", color: "#af540c", tint: "#ffedd5" },
  { slug: "speaking", title: "口语", Icon: Microphone, detail: "话题卡片 · 计时口语练习", color: "#7946bd", tint: "#f0e6ff" },
];

export function StudyHome() {
  return <div className="home-shell mx-auto max-w-7xl px-5 pb-16 pt-24 lg:px-8">
      <section className="welcome enter" aria-labelledby="home-title">
        <div>
          <p className="kicker">IELTS ACADEMIC</p>
          <h1 id="home-title">今天，练哪一科？</h1>
          <p className="welcome-copy">用一段听写或一篇阅读热身，也可以从剑桥雅思 15–21 的 {paperCount} 套真题中选一套，按考试节奏练习。</p>
          <div className="welcome-actions mt-7 flex flex-wrap items-center gap-5">
            <Link href="/listening/real-exam" className="ink-link">开始听力真题 <ArrowUpRight size={18} weight="bold" aria-hidden="true" /><LinkProgress /></Link>
            <Link href="/assessment" className="home-secondary-link">评估备考重点</Link>
          </div>
        </div>
        <div className="welcome-art" aria-hidden="true"><Flight/></div>
      </section>
      <div className="courses-heading">
        <div>
          <h2>分科练习</h2>
        </div>
      </div>
      <div className="course-grid">
        {courses.map(({slug,title,detail,Icon,color,tint},i)=>
          <Link key={slug} href={slug === "writing" ? "/writing" : "/"+slug+"/practice"} className="subject enter" style={{"--course-color":color,"--course-tint":tint,"--delay":i*55+"ms"} as React.CSSProperties}>
            <LinkProgress />
            <span className="subject-icon"><Icon weight="duotone" size={28}/></span>
            <h3>{title}</h3>
            <span className="subject-name" aria-hidden="true">{slug}</span>
            <p>{detail}</p>
            <span className="subject-action">进入练习 <ArrowUpRight size={17} weight="bold" aria-hidden="true"/></span>
          </Link>)}
      </div>
    </div>;
}
