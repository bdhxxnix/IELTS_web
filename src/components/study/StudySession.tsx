"use client";

import { useEffect, useState, type ReactNode } from "react";
import { enabled, session } from "@/lib/cloud";
import { accountKey, sameOwner, flush, restore, selectOwner, status, syncEvent } from "@/lib/study-store";

export function StudySession({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(!enabled);
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!enabled) return;
    let live = true;
    const changed = (e: Event) => setMessage((e as CustomEvent).detail);
    const reloadAccount = () => {
      setReady(false);
      location.reload();
    };
    const switchTab = (e: StorageEvent) => {
      if (e.key === accountKey || e.key === null) reloadAccount();
    };
    const resume = async (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      setReady(false);
      try {
        const cached = localStorage.getItem(accountKey) || "";
        const uid = cached ? await session() : "";
        if (live && (uid !== cached || !sameOwner(cached))) reloadAccount();
        else if (live) setReady(true);
      } catch {
        if (live) reloadAccount();
      }
    };
    const retry = () => { void flush().catch(() => status("待同步，请重试")); };
    const hide = () => { if (document.hidden) retry(); };
    window.addEventListener(syncEvent, changed);
    window.addEventListener("storage", switchTab);
    window.addEventListener("pageshow", resume);
    window.addEventListener("online", retry);
    document.addEventListener("visibilitychange", hide);
    async function boot() {
      try {
        const cached = localStorage.getItem(accountKey) || "";
        if (!cached && !location.search.includes("code=")) return;
        const uid = await session();
        if (localStorage.getItem(accountKey) !== cached) return;
        if (!live) return;
        selectOwner(uid || "");
        if (uid && navigator.onLine) await restore(uid);
        else if (uid) status("离线，记录暂存本机");
      } catch {
        status("同步异常，请检查账号");
      } finally {
        if (live) setReady(true);
      }
    }
    void boot();
    return () => {
      live = false;
      window.removeEventListener(syncEvent, changed);
      window.removeEventListener("storage", switchTab);
      window.removeEventListener("pageshow", resume);
      window.removeEventListener("online", retry);
      document.removeEventListener("visibilitychange", hide);
    };
  }, []);
  if (!ready) return <div role="status" className="p-10 text-center">正在打开自习室…</div>;
  return <>{children}{message && message !== "已同步" && <a role="status" href="/IELTS_web/account.html"
    className="fixed bottom-3 left-3 z-50 rounded-lg bg-slate-900 px-3 py-2 text-xs text-white">{message}</a>}</>;
}
