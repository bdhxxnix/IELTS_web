"use client";

import { useEffect, useState } from "react";
import { database } from "@/lib/cloud";

type Enrollment = { student: string; teacher: string; nickname: string };
type Task = { id: string; body: string; student: string };
type Score = { score: number; completedAt: string; breakdown?: Record<string, number[]> };
const labels: Record<string, string> = {
  "fill-blank": "填空", choice: "选择", "multiple-choice": "多选", map: "地图", matching: "匹配",
  completion: "填空", judgement: "判断", "short-answer": "简答",
};

function Scores({ uid }: { uid: string }) {
  const [rows, setRows] = useState<{ item: string; payload: string }[]>([]);
  const [error, setError] = useState(false);
  useEffect(() => {
    database().then(async db => {
      const r = await db.from("ielts_records").select("item,payload").eq("owner_id", uid).like("item", "score:%");
      if (r.error) throw r.error;
      setRows((r.data || []) as typeof rows);
    }).catch(() => setError(true));
  }, [uid]);
  const scores: (Score & { paper: string })[] = [];
  const totals = new Map<string, number[]>();
  for (const row of rows) {
    try {
      const [, , book, skill, test] = row.item.split(":");
      const subject = skill === "reading" ? "阅读" : "听力";
      for (const entry of JSON.parse(row.payload) as Score[]) {
        if (!Number.isInteger(entry.score) || typeof entry.completedAt !== "string") continue;
        scores.push({ ...entry, paper: book.toUpperCase() + " Test " + (+test + 1) + " " + subject });
        for (const [key, [hits, count]] of Object.entries(entry.breakdown || {})) {
          if (!Number.isInteger(hits) || !Number.isInteger(count) || count <= 0) continue;
          const label = subject + (labels[key] || key);
          const [a, b] = totals.get(label) || [0, 0];
          totals.set(label, [a + hits, b + count]);
        }
      }
    } catch { continue; }
  }
  return <div className="space-y-2">
    <h3>已批改 {scores.length} 次</h3>
    {error && <p>成绩加载失败</p>}
    {!!totals.size && <p>优先练习（含未答题）　{[...totals].sort((a,b) => a[1][0]/a[1][1] - b[1][0]/b[1][1]).slice(0,3)
      .map(([name,[a,b]]) => name + " " + a + "/" + b).join("　")}</p>}
    {scores.sort((a,b) => b.completedAt.localeCompare(a.completedAt)).map((s,i) =>
      <p key={i}>{new Date(s.completedAt).toLocaleDateString()}　{s.paper}　{s.score}/40</p>)}
  </div>;
}

export function Classroom({ uid }: { uid: string }) {
  const [teacher, setTeacher] = useState(false);
  const [roster, setRoster] = useState<Enrollment[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [student, setStudent] = useState("");
  const [message, setMessage] = useState("");
  useEffect(() => {
    database().then(async db => {
      const role = await db.from("ielts_teachers").select("uid").eq("uid", uid);
      const members = await db.from("ielts_enrollment").select("*");
      const work = await db.from("ielts_tasks").select("*").order("created_at", { ascending: false });
      if (role.error || members.error || work.error) throw new Error();
      setTeacher(!!role.data?.length);
      setRoster((members.data || []) as Enrollment[]);
      setTasks((work.data || []) as Task[]);
    }).catch(() => setMessage("班级加载失败，请刷新。"));
  }, [uid]);
  const mine = roster.find(r => r.student === uid);
  async function change(action: "join" | "leave" | "assign" | "remove", form?: FormData, id?: string) {
    try {
      const db = await database();
      const members = db.from("ielts_enrollment");
      const work = db.from("ielts_tasks");
      const result = action === "join" ? await members.insert({ student: uid, teacher: String(form?.get("teacher")).trim(), nickname: String(form?.get("nickname")).trim() })
        : action === "leave" ? await members.delete().eq("student", uid)
        : action === "assign" ? await work.insert({ teacher: uid, student, body: String(form?.get("body")).trim() })
        : await work.delete().eq("id", id!);
      if (result.error) throw result.error;
      location.reload();
    } catch { setMessage("操作失败，请检查教师 UID 或网络。"); }
  }
  return <section className="paper mt-6 space-y-4">
    <h2>{teacher ? "教师后台" : "我的班级"}</h2>
    {teacher ? <>
      <p>将上方 UID 发给学生，学生加入后即可查看成绩。</p>
      <select value={student} aria-label="学生" onChange={e => setStudent(e.target.value)}>
        <option value="">选择学生</option>
        {roster.filter(r => r.teacher === uid).map(r => <option key={r.student} value={r.student}>{r.nickname} · {r.student.slice(-6)}</option>)}
      </select>
      {student && <>
        <Scores key={student} uid={student} />
        <form className="space-y-2" onSubmit={e => { e.preventDefault(); void change("assign", new FormData(e.currentTarget)); }}>
          <label>作业内容<textarea name="body" required maxLength={500} /></label>
          <button>布置作业</button>
        </form>
      </>}
    </> : mine ? <>
      <p>{mine.nickname} · 已向教师 {mine.teacher} 分享成绩</p>
      <button onClick={() => void change("leave")}>退出班级并停止分享</button>
    </> : <form className="grid gap-3" onSubmit={e => { e.preventDefault(); void change("join", new FormData(e.currentTarget)); }}>
      <label>教师 UID<input name="teacher" required /></label>
      <label>我的昵称<input name="nickname" required maxLength={40} /></label>
      <p>加入后，教师可查看听力和阅读的批改日期、成绩及各题型正确率。作文、便签和个人答案保持私密。</p>
      <button>加入班级并分享成绩</button>
    </form>}
    {tasks.filter(t => t.student === (teacher ? student : uid)).map(t => <div key={t.id} className="whitespace-pre-wrap break-words border-t py-3">{t.body}
      {teacher && <button onClick={() => void change("remove", undefined, t.id)}>撤回</button>}</div>)}
    <p role="status">{message}</p>
  </section>;
}
