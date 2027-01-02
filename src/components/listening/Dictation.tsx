"use client";
import {
  CaretDown,
  CaretRight,
  Headphones,
  SpeakerHigh,
  Stop,
  Shuffle,
  ListNumbers,
  Play,
  BookmarkSimple,
} from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { createPlayer } from "@/lib/dictation-audio";
import { pronunciation } from "@/lib/dictation-ipa";
import { DictationStats } from "./DictationStats";
import { useState, useEffect, useRef } from "react";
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
import { WordNotes, useWordNotes } from "./WordNotes";
import "./dictation.css";

const groups = [
  {
    id: "3",
    name: "名词听写",
    hint: "人物、物品与场所，注意单复数",
  },
  {
    id: "4",
    name: "形容词与副词",
    hint: "辨别描述性词汇和词尾变化",
  },
  {
    id: "5",
    name: "短语与搭配",
    hint: "听清连续发音，练习多词拼写",
  },
  { id: "11", name: "综合听写", hint: "混合练习单词与短语" },
];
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
  const [alphabetical, setAlphabetical] = useState(false);
  const player = useRef<ReturnType<typeof createPlayer> | null>(null);
  const [playing, setPlaying] = useState("");
  const [audioError, setAudioError] = useState("");
  const sequence = useRef(0);
  useEffect(() => {
    setPlaying("");
    setAudioError("");
    return () => {
      sequence.current++;
      player.current?.dispose();
      player.current = null;
    };
  }, [book, review, practice]);
  async function speak(word: string, id: string) {
    const request = ++sequence.current;
    setAudioError("");
    if (playing === id) {
      player.current?.stop();
      setPlaying("");
      return;
    }
    setPlaying(id);
    player.current ??= createPlayer(() => {});
    const { voice, rate } = load("audio", { voice: "tts", rate: 1 });
    const ok = await player.current
      .play(word, { voice, rate })
      .catch(() => false);
    if (request === sequence.current) {
      setPlaying("");
      if (!ok) setAudioError(id);
    }
  }
  const notes = useWordNotes(book);
  function term(word: string, phon: string, id: string, entry?: Entry) {
    return (
      <div className="wl-term">
        <div>
          {entry ? (
            <WordNotes entry={entry} notes={notes} />
          ) : (
            <strong lang="en">{word}</strong>
          )}
          <button
            type="button"
            aria-label={(playing === id ? "停止朗读 " : "朗读 ") + word}
            aria-pressed={playing === id}
            onClick={() => speak(word, id)}
          >
            {playing === id ? (
              <Stop size={16} weight="fill" />
            ) : (
              <SpeakerHigh size={19} />
            )}
          </button>
        </div>
        <span className="wl-ipa" lang="en-fonipa">
          {pronunciation(word, phon)}
        </span>
        {audioError === id && <small role="status">播放失败，请重试</small>}
      </div>
    );
  }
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
  // Keep original corpus keys for drafts, history and wrong words.
  const unitLabels = new Map<string, string>();
  const chapters = groups.map((group, index) => {
    const list = units.filter((key) => key.startsWith(group.id + "."));
    list.forEach((key, i) => unitLabels.set(key, `${index + 1}.${i + 1}`));
    return { ...group, list };
  });
  const unitLabel = (key: string) => unitLabels.get(key) ?? key;
  const latest = Object.keys(drafts).sort((a, b) =>
    (drafts[b].savedAt || "").localeCompare(drafts[a].savedAt || ""),
  )[0];
  const next = latest || units.find((ch) => !history[ch]?.length) || units[0];
  const records = history[chapter] || [];
  const entries = Object.values(errors).sort((a, b) =>
    alphabetical ? a.word.localeCompare(b.word, "en") : b.n - a.n,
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
        unitLabel(chapter) +
        " · " +
        (practice.draft.shuffle ? "乱序" : "顺序") +
        "听写"
      : "错词重练"
    : review
      ? "听写结果"
      : book
        ? "错词本"
        : chapter
          ? "单元 " + unitLabel(chapter)
          : "王陆语料库听写";
  const filled = drafts[next]?.values.filter((v) => v.trim()).length || 0;
  const topic = groups.find((g) => next.startsWith(g.id + "."))?.name;
  const home = !chapter && !book && !practice && !review;
  return (
    <section className="wl mx-auto max-w-7xl px-4 pb-16 pt-8 lg:px-8">
      {!practice && (
        <header className="mb-6 flex flex-wrap items-center gap-4">
          {home ? (
            <Link className="wl-back" href="/listening/practice">
              ← 返回听力练习
            </Link>
          ) : (
            <button className="wl-back" onClick={back}>
              ← 返回{review ? (book ? "错词本" : "单元记录") : "章节"}
            </button>
          )}
          <h1 className="text-2xl font-bold text-slate-950 sm:text-3xl">
            {title}
          </h1>
          {home && (
            <button className="ml-auto" onClick={() => setBook(true)}>
              <BookmarkSimple size={18} /> 错词本 · {entries.length}
            </button>
          )}
        </header>
      )}
      {warning && <p role="alert">{warning}</p>}
      {practice ? (
        <DictationPractice
          back={back}
          title={title}
          session={practice}
          finish={finish}
        />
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
              {term(item.w, item.p, String(i))}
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
        <div className="wl-panel wl-book">
          <div className="wl-tools">
            <h2>待复习 · {entries.length} 词</h2>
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
                <button onClick={() => setAlphabetical(!alphabetical)}>
                  按{alphabetical ? "错误次数" : "字母"}排序
                </button>
              </>
            ) : (
              <p>还没有错词。</p>
            )}
          </div>
          {[...new Set(entries.map((e) => e.chap))].map((ch) => {
            const group = entries.filter((e) => e.chap === ch);
            return (
              <div key={ch} className="wl-book-group">
                <div className="wl-tools">
                  <h2>单元 {unitLabel(ch)}</h2>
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
                <div className="wl-pairs">
                  {group.map((e) => (
                    <div className="wl-pair" key={e.word}>
                      {term(e.word, e.phon, e.word, e)}

                      <span className="wl-errors">错 {e.n} 次</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : chapter ? (
        <div className="wl-unit-page">
          <div className="wl-panel wl-banner">
            <div>
              <h2>
                {groups.find((g) => chapter.startsWith(g.id + "."))?.name} ·{" "}
                {vocabulary[chapter].length} 词
              </h2>
              <div className="wl-tools">
                {drafts[chapter] && (
                  <button
                    className="primary"
                    onClick={() => start(chapter, false, true)}
                  >
                    继续听写 · 已填{" "}
                    {drafts[chapter].values.filter(Boolean).length}
                  </button>
                )}
                <button
                  className={drafts[chapter] ? "" : "primary"}
                  onClick={() => start(chapter)}
                >
                  <ListNumbers size={18} />
                  顺序听写
                </button>
                <button
                  className="wl-shuffle"
                  onClick={() => start(chapter, true)}
                >
                  <Shuffle size={18} />
                  乱序听写
                </button>
              </div>
            </div>
            <img
              alt=""
              src={"/IELTS_web/dictation/" + chapter.split(".")[0] + ".webp"}
            />
          </div>
          <DictationStats records={records} />
          {!!records.length && (
            <div className="wl-panel wl-history">
              <h2>练习记录</h2>
              {records
                .slice()
                .reverse()
                .map((r) => (
                  <div key={r.n} className="wl-line">
                    <b>第 {r.n} 次</b>
                    {new Date(r.date).toLocaleDateString("zh-CN")} ·{" "}
                    {r.mode === "shuffle" ? "乱序" : "顺序"}
                    <span>
                      答对 {r.correct} / {r.total}
                    </span>
                    <strong>{r.pct}%</strong>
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
          )}
        </div>
      ) : (
        <>
          <div className="wl-resume">
            <div className="wl-feature">
              <div className="wl-caption">
                <Headphones size={19} weight="bold" />
                {latest ? "上次练习" : "建议从这里开始"}
              </div>
              <h2>
                {topic} · 单元 {unitLabel(next)}
              </h2>
              <div className="wl-meter">
                <progress value={filled} max={vocabulary[next].length} />
                {filled} / {vocabulary[next].length} 词
              </div>
            </div>
            <svg aria-hidden="true" viewBox="0 0 240 94" className="wl-wave">
              {Array.from({ length: 40 }, (_, i) => {
                const h =
                  5 +
                  Math.abs(Math.sin(i * 1.82)) *
                    Math.sin((i * Math.PI) / 40) ** 2 *
                    (55 + 30 * Math.cos(i * 0.47));
                return (
                  <rect
                    key={i}
                    x={6 * i}
                    width="3.5"
                    rx="2"
                    y={(94 - h) / 2}
                    height={h}
                  />
                );
              })}
            </svg>
            <button
              className="primary"
              onClick={() => start(next, false, !!latest)}
            >
              <Play weight="fill" size={16} />
              {latest ? "继续" : "开始"}听写
            </button>
          </div>
          <div className="wl-heading">
            <h2>按章节练习</h2>
            <span>
              已完成 {units.filter((ch) => history[ch]?.length).length} /{" "}
              {units.length} 个单元
            </span>
          </div>
          <div className="wl-groups">
            {chapters.map(({ id, name, hint, list }, index) => {
              const open = filter === id;
              return (
                <div key={id}>
                  <button
                    className="wl-group"
                    aria-expanded={open}
                    aria-controls={"units-" + id}
                    onClick={() => setFilter(open ? "" : id)}
                  >
                    <img
                      alt=""
                      className="wl-cover"
                      width="100"
                      height="56"
                      loading="lazy"
                      src={"/IELTS_web/dictation/" + id + ".webp"}
                    />
                    <span>
                      <strong>{name}</strong>
                      <small>
                        第 {index + 1} 章 · {hint}
                      </small>
                    </span>
                    <span className="wl-count">{list.length} 个单元</span>
                    <CaretDown size={17} />
                  </button>
                  <div id={"units-" + id} hidden={!open}>
                    {list.map((k) => (
                      <button
                        key={k}
                        className="wl-unit"
                        onClick={() => {
                          setChapter(k);
                          top();
                        }}
                      >
                        <strong>单元 {unitLabel(k)}</strong>
                        <span>{vocabulary[k].length} 词</span>
                        <span>
                          {drafts[k]
                            ? "已填 " + drafts[k].values.filter(Boolean).length
                            : history[k]?.length
                              ? "上次 " + history[k].at(-1)?.pct + "%"
                              : "未练习"}
                        </span>
                        <CaretRight size={16} />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
