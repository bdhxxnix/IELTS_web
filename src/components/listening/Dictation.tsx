"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  load,
  save,
  session,
  type Session,
  type Draft,
  type Attempt,
  type Word,
  type Entry,
} from "@/lib/dictation";
import { DictationPractice } from "./DictationPractice";
import "./dictation.css";

export function Dictation({
  vocabulary,
}: {
  vocabulary: Record<string, Word[]>;
}) {
  const [chapter, setChapter] = useState("");
  const [filter, setFilter] = useState("");
  const [book, setBook] = useState(false);
  const [practice, setPractice] = useState<Session>();
  const [review, setReview] = useState<Attempt>();
  const [all, setAll] = useState(false);
  const [recent, setRecent] = useState(false);
  const [history, setHistory] = useState<Record<string, Attempt[]>>({});
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [errors, setErrors] = useState<Record<string, Entry>>({});
  const [warning, setWarning] = useState("");
  function refresh() {
    setHistory(load("hist", {}));
    setErrors(load("wb", {}));
    const saved = load<Record<string, Draft>>("draft", {});
    setDrafts(
      Object.fromEntries(
        Object.entries(saved).filter(
          ([ch, d]) =>
            vocabulary[ch] &&
            Array.isArray(d?.indices) &&
            d.values?.length === d.indices.length &&
            d.graded?.length === d.indices.length &&
            vocabulary[ch].length === d.indices.length &&
            new Set(d.indices).size === d.indices.length &&
            d.indices.every((i) => vocabulary[ch][i]),
        ),
      ),
    );
  }
  useEffect(() => {
    if (!practice) refresh();
  }, [vocabulary, practice]);
  const units = Object.keys(vocabulary);
  const latest = Object.keys(drafts).sort((a, b) =>
    (drafts[b].savedAt || "").localeCompare(drafts[a].savedAt || ""),
  )[0];
  const next = latest || units.find((ch) => !history[ch]?.length) || units[0];
  const records = history[chapter] || [];
  const entries = Object.values(errors).sort((a, b) =>
    recent ? Date.parse(b.d) - Date.parse(a.d) : b.n - a.n,
  );
  function top() {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  function start(ch: string, shuffle = false, resume = false) {
    if (
      !resume &&
      drafts[ch] &&
      !confirm("重新开始会替换本单元的未完成进度，继续吗？")
    )
      return;
    setPractice(
      session(ch, vocabulary[ch], shuffle, resume ? drafts[ch] : undefined),
    );
    setChapter(ch);
    setReview(undefined);
    top();
  }
  function retry(words: Word[]) {
    setPractice(
      session(
        "",
        words.map(({ w, p, m }) => ({ w, p, m })),
        true,
      ),
    );
    setReview(undefined);
    top();
  }
  function finish(result?: Attempt) {
    if (result && practice?.chapter) {
      const ch = practice.chapter;
      const h = load<Record<string, Attempt[]>>("hist", {});
      result.n = (h[ch]?.length || 0) + 1;
      h[ch] = [...(h[ch] || []), result];
      const d = load<Record<string, Draft>>("draft", {});
      delete d[ch];
      if (!save("hist", h) || !save("draft", d))
        setWarning("记录未能保存，请检查浏览器存储空间。");
    }
    setPractice(undefined);
    setReview(result);
    setAll(false);
    top();
  }
  function back() {
    if (practice) {
      finish();
      return;
    }
    if (review) setReview(undefined);
    else {
      setChapter("");
      setBook(false);
    }
    top();
  }
  const title = practice
    ? practice.chapter
      ? "单元 " +
        chapter +
        " · " +
        (practice.draft.shuffle ? "乱序" : "顺序") +
        "听写"
      : "错词重练"
    : review
      ? "听写结果"
      : book
        ? "错词本"
        : chapter
          ? "单元 " + chapter
          : "王陆语料库听写";
  const home = !chapter && !book && !practice && !review;
  return (
    <section className="wl mx-auto max-w-7xl px-4 pb-16 pt-8 lg:px-8">
      <header className="mb-6 flex flex-wrap items-center gap-4">
        {home ? (
          <Link className="wl-back" href="/listening/practice">
            ← 返回听力练习
          </Link>
        ) : (
          <button className="wl-back" onClick={back}>
            ← 返回{practice || review ? (book ? "错词本" : "单元记录") : "章节"}
          </button>
        )}
        <h1 className="text-2xl font-bold text-slate-950 sm:text-3xl">
          {title}
        </h1>
        {home && (
          <button className="ml-auto" onClick={() => setBook(true)}>
            错词本 · {entries.length}
          </button>
        )}
      </header>
      {warning && <p role="alert">{warning}</p>}
      {practice ? (
        <DictationPractice session={practice} finish={finish} />
      ) : review ? (
        <div className="wl-panel">
          <h2>
            答对 {review.correct} / {review.total} · {review.pct}%
          </h2>
          <div className="wl-tools">
            {!!review.wrong.length && (
              <button className="primary" onClick={() => retry(review.wrong)}>
                再练错词 ({review.wrong.length})
              </button>
            )}
            {chapter && (
              <button onClick={() => start(chapter, review.mode === "shuffle")}>
                重练本单元
              </button>
            )}
            {review.all && (
              <button onClick={() => setAll(!all)}>
                {all ? "只看错词" : "全部批改"}
              </button>
            )}
          </div>
          {!all && !review.wrong.length && <p>全部正确！</p>}
          {(all ? review.all : review.wrong)?.map((item, i) => (
            <div className="wl-line" key={i}>
              <strong className="dictation-english">{item.w}</strong>
              <span>{item.p}</span>
              <span>{item.m}</span>
              {item.ok ? (
                "✓"
              ) : (
                <del className="text-rose-700">{item.typed || "未填"}</del>
              )}
            </div>
          ))}
        </div>
      ) : book ? (
        <div className="wl-panel">
          <div className="wl-tools">
            {entries.length ? (
              <>
                <button
                  className="primary"
                  onClick={() =>
                    retry(
                      entries.map((e) => ({ w: e.word, p: e.phon, m: e.mean })),
                    )
                  }
                >
                  练习全部错词
                </button>
                <button onClick={() => setRecent(!recent)}>
                  按{recent ? "错误次数" : "最近日期"}排序
                </button>
              </>
            ) : (
              <p>还没有错词。</p>
            )}
          </div>
          {[...new Set(entries.map((e) => e.chap))].map((ch) => {
            const group = entries.filter((e) => e.chap === ch);
            return (
              <div key={ch}>
                <div className="wl-tools">
                  <h2>单元 {ch}</h2>
                  <button
                    onClick={() =>
                      retry(
                        group.map((e) => ({ w: e.word, p: e.phon, m: e.mean })),
                      )
                    }
                  >
                    练习本单元错词
                  </button>
                </div>
                {group.map((e) => (
                  <div className="wl-line" key={e.word}>
                    <strong className="dictation-english">{e.word}</strong>
                    <span>{e.phon}</span>
                    <span>{e.mean}</span>
                    <span>
                      错 {e.n} 次 · {e.d}
                    </span>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      ) : chapter ? (
        <div className="wl-panel">
          <h2>
            {vocabulary[chapter].length} 词 · 已练 {records.length} 次
          </h2>
          <div className="wl-tools">
            {drafts[chapter] && (
              <button
                className="primary"
                onClick={() => start(chapter, false, true)}
              >
                继续听写 · 已填 {drafts[chapter].values.filter(Boolean).length}
              </button>
            )}
            <button
              className={drafts[chapter] ? "" : "primary"}
              onClick={() => start(chapter)}
            >
              顺序听写
            </button>
            <button onClick={() => start(chapter, true)}>乱序听写</button>
          </div>
          {records
            .slice()
            .reverse()
            .map((r) => (
              <div key={r.n} className="wl-line">
                <b>第 {r.n} 次</b>
                {new Date(r.date).toLocaleDateString()} ·{" "}
                {r.mode === "shuffle" ? "乱序" : "顺序"}
                <progress value={r.pct} max="100" />
                {r.correct} / {r.total} · {r.pct}%
                {r.wrong && (
                  <button
                    onClick={() => {
                      setReview(r);
                      setAll(false);
                      top();
                    }}
                  >
                    查看批改
                  </button>
                )}
              </div>
            ))}
        </div>
      ) : (
        <>
          <div className="wl-panel flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2>
                {latest ? "上次练习" : "推荐练习"} · 单元 {next}
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                {latest
                  ? "已填 " + drafts[next].values.filter(Boolean).length + " / "
                  : ""}
                {vocabulary[next].length} 词　·　已完成{" "}
                {units.filter((ch) => history[ch]?.length).length} /{" "}
                {units.length} 个单元
              </p>
            </div>
            <button
              className="primary"
              onClick={() => start(next, false, !!latest)}
            >
              {latest ? "继续" : "开始"}听写 →
            </button>
          </div>
          <nav className="wl-tools" aria-label="筛选章节">
            {["", ...new Set(units.map((k) => k.split(".")[0]))].map((n) => (
              <button
                key={n}
                aria-pressed={filter === n}
                onClick={() => setFilter(n)}
              >
                {n ? "第 " + n + " 章" : "全部"}
              </button>
            ))}
          </nav>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {units
              .filter((k) => !filter || k.startsWith(filter + "."))
              .map((k) => (
                <button
                  key={k}
                  className="unit"
                  onClick={() => {
                    setChapter(k);
                    top();
                  }}
                >
                  <strong className="block text-lg">单元 {k}</strong>
                  <span className="mt-2 block text-sm text-slate-600">
                    {vocabulary[k].length} 词
                    {drafts[k]
                      ? " · 继续练习"
                      : history[k]?.length
                        ? " · 上次 " + history[k].at(-1)?.pct + "%"
                        : ""}
                  </span>
                </button>
              ))}
          </div>
        </>
      )}
    </section>
  );
}
