"use client";

import { useState } from "react";
import Link from "next/link";

export default function LocalData() {
  const [message, setMessage] = useState("");
  function backup() {
    const records = Object.entries(localStorage);
    const file = new Blob([JSON.stringify({ version: "ielts-local-1", records })], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "ielts-" + new Date().toISOString().slice(0, 10) + ".json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
  }

  async function restore(file: File) {
    try {
      const data = JSON.parse(await file.text());
      if (data?.version !== "ielts-local-1" || !Array.isArray(data.records) ||
        !data.records.every((pair: unknown) => Array.isArray(pair) && pair.length === 2 &&
          pair.every(value => typeof value === "string"))) throw new Error();
      if (!confirm("仅导入自己的备份。将覆盖同名记录，保留其他记录。确定继续？")) return;
      const previous = Object.entries(localStorage);
      try {
        for (const [key, value] of data.records) localStorage.setItem(key, value);
      } catch {
        for (const [key] of data.records) localStorage.removeItem(key);
        for (const [key, value] of previous) localStorage.setItem(key, value);
        throw new Error();
      }
      setMessage("恢复成功，请重新打开练习。");
    } catch {
      setMessage("恢复失败，请检查备份文件和浏览器可用空间。");
    }
  }

  return <main className="mx-auto max-w-xl space-y-6 px-6 py-28">
    <Link href="/">← 返回自习室</Link>
    <h1 className="text-3xl font-bold">本地数据</h1>
    <p>请使用同一浏览器继续练习。清除浏览器数据或更换设备前，请先导出备份。</p>
    <button className="rounded-xl bg-blue-700 px-5 py-3 text-white" onClick={backup}>导出备份</button>
    <label className="block">从备份恢复
      <input type="file" accept=".json" className="mt-3 block" onChange={event => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (file) void restore(file);
      }} />
    </label>
    <p role="status">{message}</p>
  </main>;
}
