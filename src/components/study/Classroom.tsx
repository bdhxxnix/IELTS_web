"use client";

import { authFeedback } from "@/lib/auth-feedback";

import { useEffect, useState, type FormEvent } from "react";
import { classroomRpc, database } from "@/lib/cloud";
import { average, reports, type RecordRow } from "@/lib/class-report";
import { ClassReport } from "./ClassReport";
import { StudentArchive } from "./StudentArchive";

type Teacher = { name: string; class_name: string; invite_code: string };
type Member = { student: string; teacher: string; nickname: string; share_all: boolean };
type Task = { id: string; body: string; student: string; done: boolean };
type Review = { id: string; essay: string; feedback: string | null; student: string; created_at: string };
type Result = { error: unknown; data: unknown };
type Operation = PromiseLike<Result>;

async function pages<T>(query: (offset: number) => Operation) {
  const rows: T[] = [];
  while (rows.length < 5000) {
    const { data, error } = await query(rows.length);
    if (error || !Array.isArray(data)) throw new Error();
    rows.push(...data);
    if (data.length < 50) return rows;
  }
  throw new Error("记录过多，请缩小查询范围");
}

async function load(uid: string, selected = "") {
  const db = await database();
  const role = await db.from("ielts_teachers").select("*").eq("uid", uid);
  const probe = await db.from("ielts_teachers").select("invite_code").eq("uid", uid);
  const legacy = !!probe.error;
  if (role.error) throw role.error;
  const teacher = role.data?.[0] as Teacher | undefined;
  const side = teacher ? "teacher" : "student";
  const [members, tasks, reviews] = await Promise.all([
    pages<Member>(i => db.from("ielts_enrollment").select("*").eq(side, uid).order("student").range(i, i + 49)),
    pages<Task>(i => db.from("ielts_tasks").select("*").eq(side, uid).order("created_at", { ascending: false }).order("id").range(i, i + 49)),
    legacy || (teacher && !selected) ? [] : pages<Review>(i => db.from("ielts_reviews").select("id,student,essay,feedback,created_at").eq(side, uid).eq("student", teacher ? selected : uid).order("created_at", { ascending: false }).order("id").range(i, i + 49)),
  ]);
  const summaries: RecordRow[] = [];
  if (teacher) {
    for (let start = 0; start < members.length; start += 25) {
      const ids = members.slice(start, start + 25).map(m => m.student);
      summaries.push(...await pages<RecordRow>(i => db.from("ielts_records")
        .select("owner_id,item,payload").in("owner_id", ids).like("item", "score:ielts:c%")
        .order("owner_id").order("item").range(i, i + 49)));
    }
  }
  return { legacy, teacher, members, tasks, reviews, scores: reports(summaries) };
}

function SharedReport({ student, summary }: { student: string; summary: ReturnType<typeof reports> }) {
  const [rows, setRows] = useState<RecordRow[]>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    setRows(undefined);
    setFailed(false);
    database().then(db => pages<RecordRow>(i => db.from("ielts_records")
      .select("owner_id,item,payload").eq("owner_id", student).order("item").range(i, i + 49)))
      .then(data => { if (live) setRows(data); })
      .catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [student, summary]);
  if (failed) return <p role="alert">读取学习记录失败，请刷新班级数据。</p>;
  if (!rows) return <p role="status">正在读取学习记录…</p>;
  return <>
    <ClassReport list={reports(rows).get(student) || []} details />
    <StudentArchive rows={rows} />
  </>;
}

type State = Awaited<ReturnType<typeof load>>;
type Action = (db: Awaited<ReturnType<typeof database>>) => Operation;

function field(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  return String(new FormData(event.currentTarget).get("value") || "").trim();
}

export function Classroom({ uid }: { uid: string }) {
  const [state, setState] = useState<State>();
  const [student, setStudent] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [code, setCode] = useState("");
  const [preview, setPreview] = useState("");
  const [activate, setActivate] = useState(false);

  useEffect(() => {
    let live = true;
    setCode(new URLSearchParams(location.hash.slice(1)).get("join") || "");
    setActivate(location.hash.startsWith("#teacher"));
    load(uid).then(data => { if (live) setState(data); })
      .catch(() => { if (live) setMessage("班级加载失败，请刷新或联系管理员。"); });
    return () => { live = false; };
  }, [uid]);

  async function run(action?: Action, errorText: string | ((error: unknown) => string) = "操作失败，请刷新检查。", checkRows = true) {
    if (busy) return;
    setBusy(true);
    setMessage("");
    try {
      if (action) {
        const result = await action(await database());
        if (result.error || (checkRows && (!Array.isArray(result.data) || !result.data.length))) throw new Error();
      }
      setState(await load(uid, student));
      setMessage(action ? "已保存" : "已刷新");
      return true;
    } catch (error) {
      setMessage(typeof errorText === "string" ? errorText : errorText(error));
      return false;
    } finally { setBusy(false); }
  }

  async function lookup() {
    setPreview("");
    setBusy(true);
    setMessage("");
    try {
      const result = await classroomRpc("ielts_invite", { code, display_name: null });
      const row = result.data?.[0];
      if (result.error || !row) throw new Error();
      setPreview(row.teacher_name + " · " + row.class_name);
    } catch { setMessage("未找到班级，请向老师确认邀请码。"); }
    finally { setBusy(false); }
  }

  if (!state) return <p role="status" className="mt-6">{message || "正在读取班级…"}</p>;
  const { legacy, teacher, members, tasks, reviews, scores } = state;
  const member = teacher ? members.find(m => m.student === student) : members[0];
  const work = tasks.filter(t => t.student === member?.student);
  const essays = reviews.filter(r => r.student === member?.student);
  const attempts = [...scores.values()].flat();
  const active = members.filter(m => (scores.get(m.student)?.[0]?.at || 0) >= Date.now() - 7 * 86400000);
  const invite = location.origin + location.pathname + "#join=" + teacher?.invite_code;

  return <section className="paper account-panel classroom mt-6">
    <header className="flex flex-wrap items-center justify-between gap-3">
      <h2>{teacher ? "教师工作台" : "我的班级"}</h2>
      <button disabled={busy} onClick={() => void run()}>刷新数据</button>
    </header>
    <p role="status">{busy ? "处理中…" : message}</p>
    <fieldset disabled={busy} className="min-w-0 space-y-5">
      {teacher ? <>
        {legacy ? <p>{teacher.name} · 将上方 UID 发给学生加入班级。</p> : <>
        <h3>{teacher.name} · {teacher.class_name}</h3>
        <div className="class-actions">
          <span>邀请码　<b className="font-mono">{teacher.invite_code}</b></span>
          <button onClick={async () => {
            try { await navigator.clipboard.writeText(invite); setMessage("邀请链接已复制"); }
            catch { setMessage("请直接复制邀请码。"); }
          }}>复制邀请链接</button>
          <button onClick={() => {
            if (confirm("旧邀请码和链接将失效，已加入的学生不受影响。继续？")) {
              void run(() => classroomRpc("ielts_rotate_invite", {}), "更换失败，请刷新。", false);
            }
          }}>更换邀请码</button>
        </div>
        <details><summary>修改班名</summary>
          <form className="class-actions" onSubmit={e => {
            const class_name = field(e);
            void run(db => db.from("ielts_teachers").update({ class_name }).eq("uid", uid).select("uid"));
          }}>
            <label>班名<input name="value" defaultValue={teacher.class_name} required maxLength={40} /></label>
            <button>保存班名</button>
          </form>
        </details>
        </>}
        <div className="class-stats">
          <div>学生人数<b>{members.length}</b></div>
          <div>近七天交卷人数<b>{active.length}</b></div>
          <div>听读平均分<b>{average(attempts)}</b></div>
          <div>{legacy ? "已布置作业" : "作业已完成"}<b>{!legacy && tasks.filter(t => t.done).length + "/"}{tasks.length}</b></div>
        </div>
        {!!attempts.length && <details>
          <summary>班级成绩趋势 · 最近七天</summary>
          <div className="weekly-scores">
            {Array.from({ length: 7 }, (_, i) => {
              const date = new Date();
              date.setDate(date.getDate() - 6 + i);
              const day = attempts.filter(a => new Date(a.at).toDateString() === date.toDateString());
              return <div key={i}><span>{date.getMonth()+1}/{date.getDate()}</span>
                <progress max={40} value={day.length ? parseFloat(average(day)) : 0} />
                <span>{average(day)} · {day.length} 次</span></div>;
            })}
          </div>
        </details>}
        {!members.length ? <p>将邀请码私发给学生，学生确认加入后刷新名单。</p> :
          <div className="roster">
            <div><span>学生</span><span>听力均分</span><span>阅读均分</span><span>最近交卷</span></div>
            {members.map(m => {
              const list = scores.get(m.student) || [];
              return <button key={m.student} aria-pressed={student === m.student} disabled={busy} onClick={async () => {
                setBusy(true);
                setMessage("");
                try {
                  setState(await load(uid, m.student));
                  setStudent(m.student);
                } catch {
                  setMessage("读取学生数据失败，请重试。");
                } finally { setBusy(false); }
              }}>
                <span>{m.nickname} · {m.student.slice(-5)}</span>
                <span>{average(list.filter(a => a.subject === "听力"))}</span>
                <span>{average(list.filter(a => a.subject === "阅读"))}</span>
                <span>{list.length ? new Date(list[0].at).toLocaleDateString() : "—"}</span>
              </button>;
            })}
          </div>}
        {!!members.length && !member && <p>选择一位学生查看报告、布置作业或批改作文。</p>}
        {member && <div className="space-y-4">
          <h2>{member.nickname} · 学情报告</h2>
          {member.share_all
            ? <SharedReport key={member.student} student={member.student} summary={scores} />
            : <><ClassReport list={scores.get(member.student) || []} details={false} /><p>学生仅分享成绩汇总。</p></>}
        </div>}
      </> : member ? <>
        <p>{member.nickname} · {member.share_all ? "已向教师分享全部学习记录。" : "仅分享听读成绩汇总。"}</p>
        {!legacy && <div className="share-consent">
          <strong>完整学习记录分享</strong>
          <p>开启后，老师可查看已同步的所有听读作答、作文草稿、批注、笔记及个人资料。</p>
          <button aria-pressed={member.share_all} onClick={() => void run(db =>
            db.from("ielts_enrollment").update({ share_all: !member.share_all }).eq("student", uid).eq("teacher", member.teacher).select("student"))}>
            {member.share_all ? "暂停完整记录分享" : "开启完整记录分享"}
          </button>
        </div>}
        <button onClick={() => {
          if (confirm("退出将立即停止全部记录分享，并删除班级内提交的作文副本和评语。请先保存需要的内容。确认退出？")) {
            void run(db => db.from("ielts_enrollment").delete().eq("student", uid).eq("teacher", member.teacher).select("student"));
          }
        }}>退出班级并停止分享</button>
      </> : legacy ? <form className="space-y-3" onSubmit={e => {
        const nickname = field(e);
        void run(db => db.from("ielts_enrollment").insert({ student: uid, teacher: code.trim(), nickname }).select("student"));
      }}>
        <p>邀请码和教师激活暂未开放，已注册的老师可提供教师 UID。</p>
        <label>教师 UID<input required value={code} onChange={e => setCode(e.target.value)} /></label>
        <label>我的昵称<input name="value" required maxLength={40} /></label>
        <p>加入后教师可以查看已同步的听读真题成绩、日期和题型统计。</p>
        <button>加入班级并分享成绩</button>
      </form> : <>
        <form className="space-y-3" onSubmit={e => {
          const nickname = field(e);
          if (!preview) { void lookup(); return; }
          void run(() => classroomRpc("ielts_invite", { code, display_name: nickname }), "加入失败，请核对邀请码并刷新。")
            .then(ok => { if (ok) { setPreview(""); setCode(""); history.replaceState(null, "", location.pathname); } });
        }}>
          <label>学生邀请码<input value={code} required maxLength={12} placeholder="输入老师提供的 12 位邀请码"
            onChange={e => { setCode(e.target.value.trim().toUpperCase()); setPreview(""); }} /></label>
          {preview && <>
            <h3>{preview}</h3>
            <label>我的昵称<input name="value" required maxLength={40} /></label>
            <p className="share-warning">加入后，老师默认只能查看听读成绩、日期和题型统计。完整学习记录需另行开启。主动提交批改的作文可单独撤回。</p>
          </>}
          <button aria-pressed="true">{preview ? "加入班级并分享成绩" : "核对班级"}</button>
        </form>
        <details open={activate} onToggle={e => setActivate(e.currentTarget.open)}>
          <summary>激活教师身份</summary>
          <form className="space-y-3" onSubmit={e => {
            const activation = field(e);
            void run(() => classroomRpc("ielts_activate_teacher", { activation }), error => authFeedback(error, "activate", !navigator.onLine), false)
              .then(ok => { if (ok) history.replaceState(null, "", location.pathname); });
          }}>
            <label>一次性教师激活码<input type="password" autoComplete="off" name="value" required /></label>
            <button aria-pressed="true">激活并进入教师工作台</button>
          </form>
        </details>
      </>}
      {member && <div key={member.student} className="space-y-4">
        <h3>作业{!legacy && " · 已完成 " + work.filter(t => t.done).length + "/" + work.length}</h3>
        {teacher && <form onSubmit={e => {
          const body = field(e);
          const form = e.currentTarget;
          void run(db => db.from("ielts_tasks").insert({ teacher: uid, student, body }).select("id"))
            .then(ok => { if (ok) form.reset(); });
        }}>
          <label>给 {member.nickname} 的作业<textarea name="value" maxLength={500} required /></label>
          <button>布置作业</button>
        </form>}
        {work.map(t => <article key={t.id}>
          <p>{!legacy && (t.done ? "已完成 · " : "待完成 · ")}{t.body}</p>
          {teacher ? <button onClick={() => void run(db => db.from("ielts_tasks").delete().eq("id", t.id).eq("student", member.student).eq("teacher", member.teacher).select("id"))}>撤回</button>
            : !legacy && <button onClick={() => void run(db => db.from("ielts_tasks").update({ done: !t.done }).eq("id", t.id).eq("student", member.student).eq("teacher", member.teacher).select("id"))}>
              {t.done ? "改为未完成" : "标记完成"}</button>}
        </article>)}
        {!legacy && <>
        <h3>作文与评语 · {essays.length} 篇</h3>
        {!teacher && <form onSubmit={e => {
          const essay = field(e);
          const form = e.currentTarget;
          void run(db => db.from("ielts_reviews").insert({ teacher: member.teacher, student: uid, essay }).select("id"))
            .then(ok => { if (ok) form.reset(); });
        }}>
          <label>只分享本次粘贴的题目和作文<textarea name="value" rows={5} required maxLength={16000} /></label>
          <button>提交给老师批改</button>
        </form>}
        {essays.map(r => <details key={r.id}>
          <summary>{new Date(r.created_at).toLocaleDateString()} · {r.feedback ? "已评阅" : "待评阅"} · {r.essay.slice(0, 32)}</summary>
          <p className="whitespace-pre-wrap">{r.essay}</p>
          {teacher ? <form onSubmit={e => {
            const feedback = field(e);
            void run(db => db.from("ielts_reviews").update({ feedback }).eq("id", r.id).eq("student", member.student).eq("teacher", member.teacher).select("id"));
          }}>
            <label>教师评语<textarea name="value" required maxLength={4000} defaultValue={r.feedback || ""} /></label>
            <button>保存评语</button>
          </form> : <>
            <p className="whitespace-pre-wrap">{r.feedback}</p>
            <button onClick={() => {
              if (confirm("删除本次提交及评语？")) void run(db => db.from("ielts_reviews").delete().eq("id", r.id).eq("student", member.student).eq("teacher", member.teacher).select("id"));
            }}>撤回作文</button>
          </>}
        </details>)}
        </>}
      </div>}
    </fieldset>
  </section>;
}
