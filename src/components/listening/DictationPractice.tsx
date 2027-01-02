"use client";
import { useEffect, useRef, useState, useLayoutEffect } from "react";
import {
  SpeakerHigh,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  ArrowsOut,
  ArrowsIn,
  X,
  ArrowLeft,
  Play,
  Stop,
} from "@phosphor-icons/react/dist/ssr";
import { createPlayer } from "@/lib/dictation-audio";
import {
  isOk,
  load,
  save,
  type Session,
  type Attempt,
  type Draft,
  type Entry,
} from "@/lib/dictation";

const defaults = { auto: false, rate: 1, rep: 1, gap: 2, voice: "tts" };
export function DictationPractice({
  back,
  title,
  session,
  finish,
}: {
  back: () => void;
  title: string;
  session: Session;
  finish: (result: Attempt) => void;
}) {
  const { chapter, words, draft } = session;
  const [values, setValues] = useState(draft.values);
  const [graded, setGraded] = useState(draft.graded);
  const [active, setActive] = useState(draft.activeIdx || 0);
  const [settings, setSettings] = useState(() => ({
    ...defaults,
    ...load("audio", {}),
  }));
  const settingsDialog = useRef<HTMLDialogElement>(null);
  const [message, setMessage] = useState("");
  const [warning, setWarning] = useState("");
  const [playing, setPlaying] = useState(-1);
  const [continuous, setContinuous] = useState(false);
  const rows = useRef<(HTMLInputElement | null)[]>([]);
  const undo = useRef([...(draft.alignHistory || [])]);
  const player = useRef<ReturnType<typeof createPlayer> | null>(null);
  const sequence = useRef(0);
  const ended = useRef(false);
  const skipAuto = useRef(false);
  const errors = useRef(
    new Set(graded.flatMap((g, i) => (g === "err" || g === "skip" ? [i] : []))),
  );
  const filled = values.filter((v) => v.trim()).length;
  const correct = graded.filter((g) => g === "ok").length;
  const wrong = graded.flatMap((g, i) =>
    g === "err" || g === "skip" ? [i] : [],
  );
  const checked = correct + wrong.length;

  const snapshot = useRef(draft);
  const [focused, setFocused] = useState(false);
  useLayoutEffect(() => {
    if (!chapter) return;
    snapshot.current = {
      ...draft,
      values,
      graded,
      activeIdx: active,
      alignHistory: undo.current,
      savedAt: new Date().toISOString(),
    };
    const timer = setTimeout(() => {
      if (!persist()) setWarning("进度未能保存，请检查存储空间。");
    }, 350);
    return () => clearTimeout(timer);
  }, [active, chapter, draft, graded, values]);

  function persist() {
    if (!chapter || ended.current) return true;
    const all = load<Record<string, Draft>>("draft", {});
    all[chapter] = snapshot.current;
    return save("draft", all);
  }

  useLayoutEffect(() => {
    const index = draft.activeIdx || 0;
    rows.current[index]?.focus({ preventScroll: true });
    if (index > 3) rows.current[index]?.scrollIntoView({ block: "center" });
    window.addEventListener("pagehide", persist);
    return () => {
      window.removeEventListener("pagehide", persist);
      sequence.current++;
      player.current?.dispose();
      player.current = null;
      persist();
    };
  }, [chapter, draft]);

  function stop() {
    sequence.current++;
    player.current?.stop();
    setContinuous(false);
    setPlaying(-1);
    setMessage("");
  }
  function focus(i: number) {
    const input = rows.current[i];
    if (!input) return;
    skipAuto.current = true;
    input.focus({ preventScroll: true });
    skipAuto.current = false;
    input.scrollIntoView({ block: "center" });
  }
  async function play(i: number, block = false, test = false) {
    stop();
    const id = sequence.current;
    player.current ??= createPlayer(
      (text: string, opts?: { retry?: boolean }) => {
        if (opts?.retry) setMessage(text);
      },
    );
    setContinuous(block);
    for (let n = i; n < words.length; n++) {
      if (block && rows.current[n]?.value.trim()) continue;
      if (!test) focus(n);
      setPlaying(n);
      for (let j = 0; j < (test ? 1 : settings.rep); j++) {
        const ok = await player.current.play(
          test ? "Testing one two three" : words[n].w,
          settings,
        );
        if (id !== sequence.current) return;
        if (!ok) {
          setMessage("发音失败，请检查网络或切换发音方式");
          setContinuous(false);
          setPlaying(-1);
          return;
        }
        if (j + 1 < settings.rep && !test)
          await new Promise((r) => setTimeout(r, 400));
        if (id !== sequence.current) return;
      }
      if (!block) break;
      await new Promise((r) => setTimeout(r, settings.gap * 1000));
      if (id !== sequence.current) return;
    }
    stop();
  }
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (e.key === "F2") {
        e.preventDefault();
        play(active);
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  });
  function align(delta: number) {
    const copy = values.slice();
    if (!delta) {
      const old = undo.current.pop();
      if (!old) return;
      setValues(old);
    } else {
      if (delta > 0) {
        copy.splice(active, 0, "");
        copy.pop();
      } else {
        copy.splice(active, 1);
        copy.push("");
      }
      undo.current.push(values);
      setValues(copy);
    }
    setGraded(words.map(() => null));
    focus(active);
  }
  function check(final: boolean) {
    if (
      final &&
      filled < words.length &&
      !confirm(
        "还有 " +
          (words.length - filled) +
          " 词未填，完成后将计入错词，确定完成吗？",
      )
    )
      return;
    stop();
    if (!filled && !final) {
      setMessage("先填写答案，再检查");
      return;
    }
    const wb = load<Record<string, Entry>>("wb", {});
    const results = words.map((word, i) => {
      const typed = values[i].trim(),
        ok = isOk(typed, word.w);
      if (!ok && (typed || final) && !errors.current.has(i)) {
        const key = word.w.toLowerCase();
        const old = wb[key];
        wb[key] = {
          word: word.w,
          phon: word.p,
          mean: word.m,
          chap: old?.chap || chapter,
          n: (old?.n || 0) + 1,
          d: new Date().toLocaleDateString("zh-CN"),
        };
        errors.current.add(i);
      }
      return { ...word, typed, ok };
    });
    if (!save("wb", wb)) setWarning("错词本未能保存");
    if (!final) {
      setGraded(results.map((r) => (!r.typed ? null : r.ok ? "ok" : "err")));
      return;
    }
    ended.current = true;
    const mistakes = results.filter((r) => !r.ok),
      score = words.length - mistakes.length;
    finish({
      n: 0,
      date: new Date().toISOString(),
      mode: draft.shuffle ? "shuffle" : "normal",
      correct: score,
      total: words.length,
      pct: Math.round((100 * score) / words.length),
      wrong: mistakes,
      all: results,
    });
  }
  return (
    <div className="wl-panel work" data-focus={focused}>
      <div className="wl-controls">
        <div className="wl-session">
          <button className="wl-back" onClick={back}>
            <ArrowLeft weight="bold" size={17} />
            返回
          </button>
          <h1>{title}</h1>
          <button
            className="wl-quiet"
            aria-pressed={focused}
            onClick={() => setFocused(!focused)}
          >
            {focused ? <ArrowsIn size={18} /> : <ArrowsOut size={18} />}
            {focused ? "退出专注" : "专注"}
          </button>
        </div>
        <div className="wl-player">
          <button
            aria-label="上一词"
            title="上一词"
            disabled={!active}
            onClick={() => play(active - 1)}
          >
            <SkipBack weight="fill" size={17} />
          </button>
          <button className="primary" onClick={() => play(active)}>
            <SpeakerHigh size={19} />
            重播 <kbd>F2</kbd>
          </button>
          <button
            aria-label="下一词"
            title="下一词"
            disabled={active === words.length - 1}
            onClick={() => play(active + 1)}
          >
            <SkipForward weight="fill" size={17} />
          </button>
          <button
            aria-pressed={continuous}
            onClick={() => (continuous ? stop() : play(0, true))}
          >
            {continuous ? (
              <Stop size={15} weight="fill" />
            ) : (
              <Play size={15} weight="fill" />
            )}
            {continuous ? "停止" : "连播"}
          </button>
          <span>Enter 下一词 · 留空跳过</span>
          <button
            aria-haspopup="dialog"
            onClick={() => settingsDialog.current?.showModal()}
          >
            <SlidersHorizontal size={19} />
            设置
          </button>
        </div>
        <dialog
          ref={settingsDialog}
          aria-label="听写设置"
          className="wl-settings"
          onClick={(e) => {
            if (e.target === e.currentTarget) settingsDialog.current?.close();
          }}
        >
          <div>
            <div className="wl-session">
              <h2>听写设置</h2>
              <button
                aria-label="关闭设置"
                onClick={() => settingsDialog.current?.close()}
              >
                <X size={19} />
              </button>
            </div>
            <div className="wl-options">
              {(["rate", "rep", "gap", "voice"] as const).map((key, i) => (
                <label key={key}>
                  {["语速", "重复次数", "间隔（秒）", "发音"][i]}{" "}
                  <select
                    value={settings[key]}
                    onChange={(e) => {
                      stop();
                      const next = {
                        ...settings,
                        [key]:
                          key === "voice"
                            ? e.target.value
                            : Number(e.target.value),
                      };
                      setSettings(next);
                      save("audio", next);
                    }}
                  >
                    {(key === "rate"
                      ? [0.75, 1, 1.25]
                      : key === "voice"
                        ? ["tts", "real"]
                        : [1, 2, 3]
                    ).map((x) => (
                      <option key={x} value={x}>
                        {x === "tts"
                          ? "合成语音"
                          : x === "real"
                            ? "词典发音"
                            : x}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
              <button
                aria-pressed={settings.auto}
                onClick={() => {
                  const next = { ...settings, auto: !settings.auto };
                  setSettings(next);
                  save("audio", next);
                }}
              >
                自动发音{settings.auto ? "开" : "关"}
              </button>
              <button onClick={() => play(active, false, true)}>试听</button>
            </div>
            <h3>输入对齐 · 第 {active + 1} 词</h3>
            <div className="wl-tools">
              <button onClick={() => align(1)}>插空</button>
              <button onClick={() => align(-1)}>上移</button>
              <button disabled={!undo.current.length} onClick={() => align(0)}>
                撤销对齐
              </button>
            </div>
          </div>
        </dialog>
      </div>
      {words.map((word, i) => (
        <div className="wl-row" key={i} data-active={active === i}>
          <button
            aria-label={"播放第 " + (i + 1) + " 词"}
            aria-pressed={playing === i}
            onClick={() => play(i)}
          >
            <SpeakerHigh size={20} />
          </button>
          <span className="wl-num">{i + 1}</span>
          <input
            className="dictation-english"
            aria-label={"第 " + (i + 1) + " 个单词"}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            ref={(node) => {
              rows.current[i] = node;
            }}
            value={values[i]}
            onChange={(e) => {
              const value = e.target.value;
              setValues((prev) => prev.map((v, n) => (n === i ? value : v)));
              if (graded[i])
                setGraded((prev) => prev.map((v, n) => (n === i ? null : v)));
              setMessage("");
            }}
            onFocus={() => {
              setActive(i);
              if (
                settings.auto &&
                !skipAuto.current &&
                !continuous &&
                !graded[i]
              )
                play(i);
            }}
            onKeyDown={(e) => {
              if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
              e.preventDefault();
              const next = graded.findIndex((g, j) => j > i && !g);
              if (next < 0) {
                check(false);
                return;
              }
              focus(next);
              if (settings.auto && !continuous) play(next);
            }}
          />
          {graded[i] && (
            <span
              className={
                "dictation-english " +
                (graded[i] === "ok" ? "text-emerald-700" : "text-rose-700")
              }
            >
              {graded[i] === "ok" ? "✓" : "✗ " + word.w}
            </span>
          )}
        </div>
      ))}
      <footer className="wl-check">
        <div className="wl-status" role="status">
          {warning ||
            message ||
            (checked
              ? "答对 " +
                correct +
                " / " +
                checked +
                " · 待订正 " +
                wrong.length +
                " · "
              : "") +
              "已填 " +
              filled +
              " / " +
              words.length}
        </div>
        {!!wrong.length && (
          <button
            onClick={() => focus(wrong.find((n) => n > active) ?? wrong[0])}
          >
            定位错词
          </button>
        )}
        <button className="primary" onClick={() => check(false)}>
          检查已填
        </button>
        <button onClick={() => check(true)}>完成</button>
      </footer>
    </div>
  );
}
