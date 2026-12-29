"use client";

import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { ChartBar } from "@phosphor-icons/react/dist/csr/ChartBar";
import { UserCircle } from "@phosphor-icons/react/dist/csr/UserCircle";
import { UsersThree } from "@phosphor-icons/react/dist/csr/UsersThree";
import { GearSix } from "@phosphor-icons/react/dist/csr/GearSix";
import { Classroom } from "@/components/study/Classroom";
import { ClassReport } from "@/components/study/ClassReport";
import { accuracy, average, reports } from "@/lib/class-report";
import { flush, personalScores, studyStore } from "@/lib/study-store";
import { database } from "@/lib/cloud";

const studentTabs = [
  { name: "学习概览", Icon: ChartBar },
  { name: "个人资料", Icon: UserCircle },
  { name: "我的班级", Icon: UsersThree },
  { name: "账号设置", Icon: GearSix },
];
const teacherTabs = [
  { name: "教学概览", Icon: ChartBar },
  { name: "个人资料", Icon: UserCircle },
  { name: "学生与班级", Icon: UsersThree },
  { name: "账号设置", Icon: GearSix },
];
const profileKey = "personal:profile";
const fields = ["nickname", "target", "date", "bio"] as const;
function readProfile() {
  let data;
  try { data = JSON.parse(studyStore.getItem(profileKey) || "{}"); } catch { data = {}; }
  return Object.fromEntries(fields.map(key => [key, typeof data?.[key] === "string" ? data[key] : ""])) as Record<typeof fields[number], string>;
}

type Props = {
  uid: string;
  revision: number;
  issues: number;
  busy: boolean;
  message: string;
  run: (job: () => Promise<void>) => Promise<void>;
  children: ReactNode;
};

export function PersonalCenter({ uid, revision, issues, busy, message, run, children }: Props) {
  const [teacher, setTeacher] = useState(false);
  const [roleReady, setRoleReady] = useState(false);
  const [tab, setTab] = useState(() => /^#(teacher|join=)/.test(location.hash) ? 2 : issues ? 3 : 0);
  const tabs = teacher ? teacherTabs : studentTabs;
  useEffect(() => {
    let live = true;
    database().then(async db => {
      const result = await db.from("ielts_teachers").select("uid").eq("uid", uid);
      if (result.error) throw result.error;
      if (live) {
        const isTeacher = !!result.data?.length;
        setTeacher(isTeacher);
        if (isTeacher && !location.hash.startsWith("#join=")) setTab(current => current === 3 ? 3 : 2);
      }
    }).catch(() => {}).finally(() => { if (live) setRoleReady(true); });
    return () => { live = false; };
  }, [uid]);
  const profile = useMemo(readProfile, [revision]);
  const attempts = useMemo(() => reports(personalScores(uid)).get(uid) || [], [uid, revision]);
  const types = accuracy(attempts);
  const weak = types[0];
  const strong = types.at(-1);
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    if (location.hash === "#teacher-retry") setTab(2);
    else if (location.hash.startsWith("#join=")) setTab(2);
  }, []);

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const next = Object.fromEntries(fields.map(key => [key, String(form.get(key) || "").trim()]));
    void run(async () => {
      studyStore.setItem(profileKey, JSON.stringify(next));
      await flush();
      setSaved(true);
    });
  }

  if (!roleReady && /^#(teacher|join=)/.test(location.hash)) return <p role="status" className="pt-32 text-center">正在打开班级工作台…</p>;
  return <div className={teacher ? "personal-center teacher-center" : "personal-center"}>
    <aside className="account-panel">
      <div className="member-badge">
        <span aria-hidden="true">{Array.from(profile.nickname)[0] || <UserCircle size={38} />}</span>
        <div><h1>{profile.nickname || (teacher ? "教师工作台" : "个人中心")}</h1>
          <p>{teacher ? "教师 · " + (profile.bio || "班级管理与学情追踪") :
            profile.target ? "目标 " + profile.target + " 分" : "雅思备考"}{!teacher && profile.date && " · " + profile.date}</p>
        </div>
      </div>
      {profile.bio && <p className="member-bio">{profile.bio}</p>}
      <nav aria-label="个人中心">{tabs.map(({ name, Icon }, i) =>
        <button key={name} aria-current={tab === i ? "page" : undefined} onClick={() => { setTab(i); setSaved(false); }}>
          <Icon size={18} aria-hidden="true" />{name}{i === 3 && issues > 0 && " · " + issues}
        </button>)}</nav>
      <Link href="/classroom-guide">教师与学生使用手册</Link>
    </aside>
    <div className="center-body">
      {message && <p role="status">{message}</p>}
      {issues > 0 && tab !== 3 && <button onClick={() => setTab(3)}>有 {issues} 项同步冲突，前往账号设置处理 →</button>}
      {tab === 0 && teacher && <section className="account-panel overview teacher-overview">
        <p className="teacher-eyebrow">TEACHING OVERVIEW</p>
        <h2>教学概览</h2>
        <p>集中管理班级、查看学生真题表现，并跟进作业与作文反馈。</p>
        <div className="teacher-actions">
          <button aria-pressed="true" onClick={() => setTab(2)}>打开教师工作台 <UsersThree size={18} /></button>
          <button onClick={() => setTab(1)}>完善教师资料 <UserCircle size={18} /></button>
        </div>
        <div className="teacher-note"><span>学生成绩</span><p>在「学生与班级」中选择学生，可查看听力、阅读均分与题型表现。</p></div>
        <div className="teacher-note"><span>作业与作文</span><p>布置练习、跟进完成情况，并为学生主动提交的作文填写评语。</p></div>
      </section>}
      {tab === 0 && !teacher && <>
        <section className="account-panel overview">
          <h2>学习概览</h2>
          <div className="class-stats">
            <div>真题交卷<b>{attempts.length} 次</b></div>
            {["听力", "阅读"].map(subject => <div key={subject}>{subject}均分<b>{average(attempts.filter(a => a.subject === subject))}</b></div>)}
            <div>最近交卷<b>{attempts.length ? new Date(attempts[0].at).toLocaleDateString("zh-CN", { month: "short", day: "numeric" }) : "—"}</b></div>
          </div>
          <h3>练习评价</h3>
          {!attempts.length ? <p>完成一套听力或阅读真题并批改后，这里会显示你的强项和下一步练习建议。</p> : <>
            <p>最近一次完成 {attempts[0].paper}，答对 {attempts[0].score} 题。</p>
            {strong && weak && <p>
              {strong.hits > 0 && strong.hits / strong.count > weak.hits / weak.count &&
                <>表现最好的是{strong.name}，答对 {strong.hits}/{strong.count} 题。</>}
              {weak.hits === weak.count ? "已统计的题型全部答对，可以尝试下一套限时练习。" :
                <>下次优先复盘{weak.name}，有 {weak.count - weak.hits} 题错答或未答。</>}
            </p>}
          </>}
          <div className="class-actions">
            {weak && weak.hits < weak.count && <Link href={weak.name.startsWith("听力") ? "/listening/type-practice" : "/reading/type-practice"}>开始专项练习 →</Link>}
            <Link href="/listening/real-exam">听力真题 →</Link><Link href="/reading/real-exam">阅读真题 →</Link>
          </div>
        </section>
        {!!attempts.length && <section className="account-panel space-y-4">
          <p>汇总每册每套听读真题最近三次批改结果，用时包含交卷前的休息时间。</p>
          <ClassReport list={attempts} details />
        </section>}
      </>}
      {tab === 1 && <section className="paper account-panel">
        <h2>个人资料</h2>
        <form key={revision} className="profile-form" onSubmit={save} onChange={() => setSaved(false)}>
          <label>昵称<input name="nickname" maxLength={24} defaultValue={profile.nickname} placeholder="怎么称呼你？" /></label>
          <label>目标总分<select name="target" defaultValue={profile.target}>
            <option value="">暂未设置</option>
            {Array.from({ length: 17 }, (_, i) => (1 + i / 2).toFixed(1)).map(n => <option key={n}>{n}</option>)}
          </select></label>
          <label>考试日期<input type="date" name="date" defaultValue={profile.date} /></label>
          <label>备考计划<textarea name="bio" rows={3} maxLength={120} defaultValue={profile.bio} placeholder="例如，每周精听两套真题" /></label>
          <div className="class-actions"><button disabled={busy} aria-pressed="true">保存资料</button>
            <span role="status">{saved && "资料已保存"}</span></div>
        </form>
      </section>}
      {tab === 2 && <>
        <header className="center-heading">
          <div><p className="teacher-eyebrow">{teacher ? "CLASSROOM" : "MY CLASS"}</p>
            <h2>{teacher ? "教师工作台" : "我的班级"}</h2>
            <p>{teacher ? "查看学生进度、布置作业并提供反馈。" : "加入老师的班级，查看作业并按需分享学习记录。"}</p>
          </div>
        </header>
        {location.hash === "#teacher-retry" && !message && <p role="alert">账号已注册，请在下方重新激活教师身份。</p>}
        <Classroom key={uid} uid={uid} />
      </>}
      {tab === 3 && <section className="paper account-panel space-y-5">
        <h2>账号设置</h2>
        {children}
      </section>}
    </div>
  </div>;
}
