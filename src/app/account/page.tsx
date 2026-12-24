"use client";

import { useEffect, useState, type FormEvent } from "react";
import { cloud, enabled, session, wechat } from "@/lib/cloud";
import { conflicts, flush, importGuest, resolveConflict, restore, selectOwner } from "@/lib/study-store";
import { MainLayout } from "@/components/layout/MainLayout";
import { Classroom } from "@/components/study/Classroom";

const modes = ["密码登录", "注册", "验证码登录", "重设密码"];
type Verify = (code: string) => Promise<void>;

export default function Account() {
  const [uid, setUid] = useState("");
  const [mode, setMode] = useState(0);
  const [verify, setVerify] = useState<Verify>();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(true);
  const [issues, setIssues] = useState<string[]>([]);
  useEffect(() => {
    if (!enabled) return;
    session().then(id => {
      setUid(id || "");
      selectOwner(id || "");
      if (id) setIssues(conflicts(id));
    }).catch(() => setMessage("暂时无法验证登录状态，请检查网络。")).finally(() => setBusy(false));
  }, []);

  async function run(job: () => Promise<void>) {
    setBusy(true);
    setMessage("");
    try { await job(); }
    catch {
      setIssues(conflicts(uid));
      setMessage(uid ? "操作未完成，请检查网络和同步冲突后重试。" : "验证未完成，请检查账号、密码或验证码后重试。");
    } finally { setBusy(false); }
  }

  async function finish() {
    const id = await session();
    if (!id) throw new Error("登录失败");
    selectOwner(id);
    location.replace(location.pathname);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("identity")).trim();
    const password = String(form.get("password"));
    void run(async () => {
      if (verify) return verify(String(form.get("code")).trim());
      const { auth } = await cloud();
      if (mode === 0) {
        const result = await auth.signInWithPassword(email.includes("@") ? { email, password } : { username: email, password });
        if (result.error) throw result.error;
        return finish();
      }
      if (mode === 3) {
        const { data, error } = await auth.resetPasswordForEmail(email);
        if (error || !data?.updateUser) throw error;
        setVerify(() => async (nonce: string) => {
          const result = await data.updateUser!({ nonce, password });
          if (result.error) throw result.error;
          await finish();
        });
      } else {
        const { data, error } = mode === 1 ? await auth.signUp({ email, password }) : await auth.signInWithOtp({ email });
        if (error || !data?.verifyOtp) throw error;
        setVerify(() => async (token: string) => {
          const result = await data.verifyOtp!({ token });
          if (result.error) throw result.error;
          await finish();
        });
      }
      setMessage("请查收邮箱验证码。");
    });
  }
  async function oauth() {
    const { auth } = await cloud();
    const options = { redirectTo: location.origin + location.pathname };
    const result = uid ? await auth.linkIdentity({ provider: "wechat" }) :
      await auth.signInWithOAuth({ provider: "wechat", options });
    if (result.error) throw result.error;
    if (result.data && "url" in result.data && typeof result.data.url === "string") location.assign(result.data.url);
  }
  return <MainLayout showFooter={false}>
    <div className="mx-auto max-w-3xl px-4 py-10">
      <section className="paper space-y-5">
        <h1 className="text-2xl font-semibold">{uid ? "学习账号" : "登录自习室"}</h1>
        {!enabled ? <p>当前站点仅支持访客练习。</p> : uid ? <>
          <p className="break-all">我的 UID　{uid}</p>
          <div className="flex flex-wrap gap-2">
            <button disabled={busy} onClick={() => run(async () => { await restore(uid); setMessage("同步完成"); })}>立即同步</button>
            <button disabled={busy} onClick={() => run(async () => {
              if (!confirm("将此浏览器中的访客练习、作文和便签复制到你的账号？已有同项记录将跳过。")) return;
              importGuest();
              await flush();
              setMessage("导入完成");
            })}>导入访客练习</button>
            <button disabled={busy} onClick={() => run(async () => {
              try { await flush(); } catch { if (!confirm("部分修改尚未同步，仍要退出吗？")) return; }
              await (await cloud()).auth.signOut();
              selectOwner("");
              location.replace(location.pathname);
            })}>退出登录</button>
          </div>
          {issues.map(key => <div key={key}>
            <p>两个设备修改了同一项练习，选择要保留的版本（{key.split("/").at(-1)}）。</p>
            {[true, false].map(local => <button key={String(local)} disabled={busy} onClick={() => run(async () => {
              resolveConflict(key, local);
              setIssues(conflicts(uid));
              await flush();
            })}>{local ? "保留本机" : "保留云端"}</button>)}
          </div>)}
        </> : <>
          <div className="flex flex-wrap gap-2">{modes.map((label, index) =>
            <button key={label} disabled={busy} aria-pressed={index === mode} onClick={() => {
              setMode(index); setVerify(undefined); setMessage("");
            }}>{label}</button>)}</div>
          <form key={mode} onSubmit={submit} className="grid max-w-md gap-4">
            {verify ? <label>邮箱验证码<input name="code" autoComplete="one-time-code" required /></label> : <>
              <label>{mode ? "邮箱" : "邮箱或用户名"}<input name="identity" type={mode ? "email" : "text"} autoComplete="username" required /></label>
              {mode !== 2 && <label>{mode === 3 ? "新密码" : "密码"}<input name="password" type="password" autoComplete={mode ? "new-password" : "current-password"} required /></label>}
            </>}
            <p className="text-sm">登录后会将练习、批注和作文同步到你的账号。访客记录可在登录后手动导入。</p>
            <button disabled={busy} aria-pressed="true">{busy ? "请稍候…" : verify ? "确认验证码" : mode ? "发送验证码" : "登录"}</button>
          </form>
        </>}
        {wechat && <button disabled={busy} onClick={() => run(oauth)}>{uid ? "绑定微信" : "微信扫码登录"}</button>}
        <p role="status">{message}</p>
      </section>
      {uid && <Classroom uid={uid} />}
    </div>
  </MainLayout>;
}
