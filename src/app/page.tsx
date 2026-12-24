import { LinkProgress } from "@/components/layout/LinkProgress";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { BookOpen } from "@phosphor-icons/react/dist/ssr/BookOpen";
import { Headphones } from "@phosphor-icons/react/dist/ssr/Headphones";
import { Microphone } from "@phosphor-icons/react/dist/ssr/Microphone";
import { PenNib } from "@phosphor-icons/react/dist/ssr/PenNib";
import { MainLayout } from "@/components/layout/MainLayout";
import { FAQSection } from "@/components/home/FAQSection";
import { books } from "@/lib/cambridge";

const paperCount = Object.values(books).reduce((total, volume) => total + volume.tests.length, 0);

const courses = [
  { slug: "listening", title: "听力", Icon: Headphones, detail: "原声听力 · 王陆语料库听写", color: "#2f56cf", tint: "#e4ebff" },
  { slug: "reading", title: "阅读", Icon: BookOpen, detail: "学术文章 · 分篇答题与批改", color: "#08765e", tint: "#d9f5ec" },
  { slug: "writing", title: "写作", Icon: PenNib, detail: "图表分析 · 议论文与范文", color: "#af540c", tint: "#ffedd5" },
  { slug: "speaking", title: "口语", Icon: Microphone, detail: "话题卡片 · 计时口语练习", color: "#7946bd", tint: "#f0e6ff" },
];

function Flight() {
  return <svg aria-hidden="true" className="flight" viewBox="0 0 520 340" fill="none">
    <circle cx="290" cy="173" r="140" fill="#dbe8ff"/>
    <circle cx="162" cy="104" r="46" fill="#ffcd59"/>
    <g stroke="#264cb7" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <path fill="white" stroke="none" d="M54 154a29 29 0 0 1 31-26 43 43 0 0 1 80-3 27 27 0 0 1 33 29Z M371 179a30 30 0 0 1 55-13 22 22 0 0 1 32 13Z"/>
      <path d="M68 208C-1 121 280 202 254 109c-14-48-74 15-20 29 52 13 83-28 116-57" strokeDasharray="5 8"/>
      <ellipse cx="263" cy="302" rx="195" ry="12" fill="#b3cbff" stroke="none"/>
      <path d="M92 214l177 31 162-44 21 75-184 36-192-32Z" fill="#244bd1"/>
      <path d="M93 205q90-10 172 43 75-58 161-55l15 72q-87-4-174 38-96-33-180-33Z" fill="#d2e3ff"/>
      <path d="M103 195q87-12 162 46 80-66 153-59l15 72q-95-2-166 48-83-46-173-42Z" fill="white"/>
      <path d="M111 179q86-5 154 62 78-74 144-73l14 75q-84 1-156 59-75-54-165-53Z" fill="#fff"/>
      <path d="M265 241l2 61M131 199q52 2 108 42M129 213q56 3 108 42M127 227q55 1 91 26M294 238q53-42 98-45M296 252q54-40 99-45M311 254q39-28 86-33" stroke="#97b5f6"/>
      <path d="M151 255l29 7-8 38-12-12-18 5Z" fill="#ffbb38"/>
      <g className="plane">
        <path d="M302 63l170-42-68 128-26-53Z" fill="#fff"/>
        <path d="M343 81l129-60-94 75-24 35Z" fill="#739bff"/>
        <path d="M354 131l24-35 12 23Z" fill="#264cb7"/>
      </g>
      <path d="M52 69v24m-12-12h24m395 118v22m-11-11h22M286 41v14m-7-7h14" strokeWidth="4"/>
    </g>
  </svg>;
}

export default function HomePage() {
  return <MainLayout>
    <div className="home-shell mx-auto max-w-7xl px-5 pb-16 pt-24 lg:px-8">
      <section className="welcome enter" aria-labelledby="home-title">
        <div>
          <p className="kicker">IELTS Academic · 备考练习</p>
          <h1 id="home-title">今天，练哪一科？</h1>
          <p className="welcome-copy">从一段听写、一篇阅读开始；也可以用 Cambridge 17–21 的 {paperCount} 套真题，按考试节奏练习听、读、写、说。</p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Link href="/listening/real-exam" className="ink-link">打开整套听力练习<LinkProgress /></Link>
            <Link href="/assessment" className="home-secondary-link">了解自己的备考重点</Link>
          </div>
          <p className="welcome-note"><span aria-hidden="true" />答题自动保存在本机，可随时回来继续</p>
        </div>
        <div className="welcome-art" aria-label="沿着练习路线逐步抵达目标" role="img"><Flight/></div>
      </section>
      <div className="courses-heading">
        <div>
          <h2>分科练习</h2>
        </div>
        <p>选择最需要提升的一科，从专项练习或整套试卷开始。</p>
      </div>
      <div className="course-grid">
        {courses.map(({slug,title,detail,Icon,color,tint},i)=>
          <Link key={slug} href={slug === "writing" ? "/writing" : "/"+slug+"/practice"} className="subject enter" style={{"--course-color":color,"--course-tint":tint,"--delay":i*55+"ms"} as React.CSSProperties}>
            <LinkProgress />
            <span className="subject-icon"><Icon weight="duotone" size={28}/></span>
            <h3>{title}</h3>
            <p>{detail}</p>
            <span className="subject-action">进入练习 <ArrowUpRight size={17} weight="bold" aria-hidden="true"/></span>
          </Link>)}
      </div>
    </div>
    <FAQSection/>
  </MainLayout>;
}
