"use client";

import { useEffect, useState, useRef, type ReactNode, type FormEvent } from "react";
import { authFeedback, type AuthStep } from "@/lib/auth-feedback";
import { classroomRpc, cloud, enabled, session, wechat } from "@/lib/cloud";
import { clearDeviceRecords, conflicts, flush, importGuest, resolveConflict, restore, selectOwner } from "@/lib/study-store";
import { useRouter } from "next/navigation";
import { X } from "@phosphor-icons/react/dist/csr/X";
import { Eye } from "@phosphor-icons/react/dist/csr/Eye";
import { EyeSlash } from "@phosphor-icons/react/dist/csr/EyeSlash";
import { PersonalCenter } from "./PersonalCenter";


const modes = ["密码登录", "学生注册", "验证码登录", "重设密码", "教师注册"];
type Verify = (code: string) => Promise<void>;

export function Account({ background, illustration }: { background: ReactNode; illustration: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const [dialogOpen, setDialogOpen] = useState(true);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(!enabled);
  const [revision, setRevision] = useState(0);
  const [uid, setUid] = useState("");
  const [mode, setMode] = useState(0);
  const [verify, setVerify] = useState<Verify>();
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(true);
  const [issues, setIssues] = useState<string[]>([]);
  useEffect(() => {
    if (!enabled) return;
    if (location.hash === "#teacher") setMode(4);
    if (location.hash === "#register") setMode(1);
    session().then(id => {
      setUid(id || "");
      selectOwner(id || "");
      if (id) setIssues(conflicts(id));
    }).catch(error => { setFailed(true); setMessage(authFeedback(error, "session", !navigator.onLine)); }).finally(() => { setBusy(false); setReady(true); });
  }, []);

  async function run(job: () => Promise<void>, step?: AuthStep) {
    setFailed(false);
    setBusy(true);
    setMessage("");
    try { await job(); if (uid) setRevision(v => v + 1); }
    catch (error) {
      setFailed(true);
      if (uid) setIssues(conflicts(uid));
      setMessage(step ? authFeedback(error, step, !navigator.onLine) : "操作未完成，请检查网络和同步冲突后重试。");
    } finally { setBusy(false); }
  }

  async function finish(activation?: string) {
    const id = await session();
    if (!id) throw new Error("登录失败");
    selectOwner(id);
    if (activation) {
      try {
        await classroomRpc("ielts_activate_teacher", { activation });
      } catch (error) {
        setMessage("账号已注册。" + authFeedback(error, "activate", !navigator.onLine));
        history.replaceState(null, "", location.pathname + "#teacher-retry");
        setUid(id);
        setDialogOpen(false);
        return;
      }
    }
    setUid(id);
    setIssues(conflicts(id));
    try { await restore(id); } catch { setMessage("已登录，部分记录同步失败，可在账号设置重试。"); }
    setDialogOpen(false);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("identity")).trim();
    const password = String(form.get("password"));
    const activation = mode === 4 ? String(form.get("activation")).trim() : undefined;
    const step: AuthStep = verify ? "verify" : mode === 0 ? "password" : mode === 1 ? "register" :
      mode === 2 ? "send" : mode === 3 ? "reset" : "teacher";
    void run(async () => {
      if (!navigator.onLine) throw new Error("offline");
      if (verify) return verify(String(form.get("code")).trim());
      const { auth } = await cloud();
      if (mode === 0) {
        const result = await auth.signInWithPassword(email.includes("@") ? { email, password } : { username: email, password });
        if (result.error) throw result.error;
        return finish();
      }
      if (mode === 3) {
        const { data, error } = await auth.resetPasswordForEmail(email);
        if (error || !data?.updateUser) throw error ?? new Error("NO_OTP_HANDLER");
        setVerify(() => async (nonce: string) => {
          const result = await data.updateUser!({ nonce, password });
          if (result.error) throw result.error;
          await finish(activation);
        });
      } else {
        const { data, error } = (mode === 1 || mode === 4) ? await auth.signUp({ email, password }) : await auth.signInWithOtp({ email });
        if (error || !data?.verifyOtp) throw error ?? new Error("NO_OTP_HANDLER");
        setVerify(() => async (token: string) => {
          const result = await data.verifyOtp!({ token });
          if (result.error) throw result.error;
          await finish(activation);
        });
      }
      setMessage("请查收邮箱验证码。");
    }, step);
  }
  async function oauth() {
    const { auth } = await cloud();
    const options = { redirectTo: location.origin + location.pathname };
    const result = uid ? await auth.linkIdentity({ provider: "wechat" }) :
      await auth.signInWithOAuth({ provider: "wechat", options });
    if (result.error) throw result.error;
    if (result.data && "url" in result.data && typeof result.data.url === "string") location.assign(result.data.url);
  }

  useEffect(() => {
    const panel = dialog.current;
    if (!panel || !ready) return;
    if (uid || !dialogOpen) {
      if (panel.open) panel.close();
      return;
    }
    if (!panel.open) panel.showModal();
  }, [uid, ready, dialogOpen]);

  useEffect(() => {
    const reopen = () => { setDialogOpen(true); };
    window.addEventListener("ielts-account-open", reopen);
    return () => window.removeEventListener("ielts-account-open", reopen);
  }, []);

  function signOut(clear: boolean) {
    if (clear && !confirm("将清除本浏览器中当前账号的本地学习记录、冲突副本，以及访客练习和诊断记录。云端记录和其他账号的记录不受影响。确定继续吗？")) return;
    void run(async () => {
      try { await flush(); } catch {
        if (clear) {
          setFailed(true);
          setMessage("还有未同步的记录，请先同步或处理冲突，再清除本机记录。也可以仅退出登录。");
          return;
        }
        if (!confirm("部分修改尚未同步，仍要退出吗？")) return;
      }
      await (await cloud()).auth.signOut();
      selectOwner("");
      setUid("");
      setIssues([]);
      setVerify(undefined);
      setVisible(false);
      setDialogOpen(true);
      if (clear) clearDeviceRecords(uid);
    });
  }

  function change(next: number) {
    setFailed(false);
    setMode(next);
    setVisible(false);
    setVerify(undefined);
    setMessage("");
  }

  if (!ready) return <p role="status" className="pt-32 text-center">正在打开账号…</p>;
  if (uid) return <PersonalCenter uid={uid} revision={revision} issues={issues.length}
    message={message} run={run} busy={busy}>
          <p className="break-all">我的 UID　{uid}</p>
          <div className="flex flex-wrap gap-2">
            <button disabled={busy} onClick={() => run(async () => { await restore(uid); setMessage("同步完成"); })}>立即同步</button>
            <button disabled={busy} onClick={() => run(async () => {
              if (!confirm("将此浏览器中的访客练习、作文和便签复制到你的账号？已有同项记录将跳过。")) return;
              await importGuest(confirm("同步成功后，是否移除内容相同的访客副本？取消将保留副本。"));
              setMessage("导入完成");
            })}>导入访客练习</button>
            <button disabled={busy} onClick={() => signOut(false)}>退出登录</button>
            <button disabled={busy} onClick={() => signOut(true)}>退出并清除本机记录</button>
          </div>
          {issues.map(key => <div key={key}>
            <p>两个设备修改了同一项练习，选择要保留的版本（{key.split("/").at(-1)}）。</p>
            {[true, false].map(local => <button key={String(local)} disabled={busy} onClick={() => run(async () => {
              resolveConflict(key, local);
              setIssues(conflicts(uid));
              await flush();
            })}>{local ? "保留本机" : "保留云端"}</button>)}
          </div>)}

    {wechat && <button disabled={busy} onClick={() => run(oauth, "wechat")}>绑定微信</button>}
  </PersonalCenter>;

  const registering = mode === 1 || mode === 4;
  const title = verify ? "验证邮箱" : registering || mode === 3 ? modes[mode] : "登录自习室";
  const close = () => { setDialogOpen(false); router.replace("/account", { scroll: false }); };
  return <>
    {background}
    <dialog className="auth-window" ref={dialog} aria-labelledby="auth-title"
      onCancel={e => { e.preventDefault(); close(); }}
      onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className="auth-grid">
        <button className="auth-close" aria-label="关闭并返回首页" onClick={close}><X size={20} /></button>
        <aside aria-hidden="true">
          <strong>IELTS 自习室</strong>
          {illustration}
          <p>把每一次练习，<br />都变成看得见的进步。</p>
        </aside>
        <section>
          <h1 id="auth-title">{title}</h1>
          {!enabled ? <p>当前站点仅支持访客练习。</p> : <>
            {!verify && mode !== 3 && <div className="auth-tabs">
              {(registering ? [1, 4] : [0, 2]).map(index =>
                <button key={index} disabled={busy} aria-pressed={mode === index}
                  onClick={() => change(index)}>{modes[index]}</button>)}
            </div>}
            {mode === 4 && !verify && <p>受邀教师请填写管理员私发的激活码。已有账号可登录后在「我的班级」激活。</p>}
            <form key={String(mode) + String(!!verify)} onSubmit={submit}>
              {verify ? <label>邮箱验证码<input name="code" autoComplete="one-time-code" required placeholder="输入邮件中的验证码" /></label> : <>
                <label>{mode ? "邮箱" : "邮箱或用户名"}
                  <input name="identity" type={mode ? "email" : "text"} autoComplete={mode === 0 ? "username" : "email"}
                    required placeholder={mode ? "请输入邮箱地址" : "请输入邮箱或用户名"} />
                </label>
                {mode !== 2 && <div className="auth-password">
                  <label>{mode === 3 ? "新密码" : "密码"}
                    <input name="password" type={visible ? "text" : "password"} autoComplete={mode ? "new-password" : "current-password"}
                      required placeholder={registering || mode === 3 ? "请设置密码" : "请输入密码"} />
                  </label>
                  <button type="button" aria-label={visible ? "隐藏密码" : "显示密码"} onClick={() => setVisible(!visible)}>
                    {visible ? <EyeSlash size={19} /> : <Eye size={19} />}
                  </button>
                </div>}
                {mode === 4 && <label>一次性教师激活码<input name="activation" type="password" autoComplete="off" required placeholder="请输入教师激活码" /></label>}
              </>}
              {mode === 0 && !verify && <button type="button" className="auth-forgot" disabled={busy} onClick={() => change(3)}>忘记密码？</button>}
              <p role={failed ? "alert" : "status"}>{message}</p>
              <button className="auth-submit" disabled={busy}>{busy ? "请稍候…" : verify ? "确认验证码" : mode ? "发送验证码" : "登录"}</button>
            </form>
            <div className="auth-switch">
              {verify ? <button disabled={busy} onClick={() => change(mode)}>返回修改信息</button>
                : registering || mode === 3 ? <button disabled={busy} onClick={() => change(0)}>已有账号，返回登录</button>
                : <>{[1, 4].map(index => <button key={index} disabled={busy} onClick={() => change(index)}>{modes[index]}</button>)}</>}
              {wechat && <button disabled={busy} onClick={() => run(oauth, "wechat")}>微信扫码登录</button>}
            </div>
          </>}
          <a className="auth-guide" href="/IELTS_web/classroom-guide">教师与学生使用手册</a>
        </section>
      </div>
    </dialog>
  </>;
}
