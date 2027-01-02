import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Entry } from "@/lib/dictation";
import { pronunciation } from "@/lib/dictation-ipa";

type Notes = Record<string, [string, string[], string, string]>;
const names: Record<string, string> = {
  a: "形容词",
  n: "名词",
  v: "动词",
  r: "副词",
};
export function useWordNotes(enabled: boolean) {
  const [notes, setNotes] = useState<Notes>();
  useEffect(() => {
    if (!enabled || notes) return;
    const controller = new AbortController();
    fetch("/IELTS_web/dictation/notes.json", { signal: controller.signal })
      .then((r) => r.json())
      .then(setNotes)
      .catch(() => {
        if (!controller.signal.aborted) setNotes({});
      });
    return () => controller.abort();
  }, [enabled, notes]);
  return notes;
}
export function WordNotes({ entry, notes }: { entry: Entry; notes?: Notes }) {
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLAnchorElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const { word, phon, mean, chap } = entry;
  const key = word.toLowerCase();
  const [tags, family, example, contrast] = notes?.[key] || ["", [], ""];
  const type =
    tags
      .split("")
      .map((t) => names[t])
      .join(" / ") ||
    (/\s/.test(word)
      ? "短语"
      : chap.startsWith("3.")
        ? "名词"
        : chap === "4.4"
          ? "副词"
          : chap.startsWith("4.")
            ? "形容词"
            : "词性待核对");
  function show() {
    clearTimeout(timer.current);
    setOpen(true);
  }
  function hide() {
    timer.current = setTimeout(() => setOpen(false), 140);
  }
  useEffect(() => () => clearTimeout(timer.current), []);
  useLayoutEffect(() => {
    if (!open) return;
    const link = anchor.current!,
      panel = box.current!;
    function place() {
      const rect = link.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) {
        setOpen(false);
        return;
      }
      const { offsetWidth: w, offsetHeight: h } = panel;
      const below = rect.bottom + 10;
      panel.style.left =
        Math.max(12, Math.min(rect.left - 18, window.innerWidth - w - 12)) +
        "px";
      panel.style.top =
        Math.max(
          10,
          below + h <= window.innerHeight - 10 ? below : rect.top - h - 10,
        ) + "px";
    }
    function outside(e: PointerEvent) {
      if (!link.parentElement?.contains(e.target as Node)) setOpen(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    place();
    const observer = new ResizeObserver(place);
    observer.observe(panel);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  const url =
    "https://dictionary.cambridge.org/dictionary/english/" +
    encodeURIComponent(key.replaceAll(" ", "-"));
  return (
    <div
      className="wl-anchor"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") show();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") hide();
      }}
      onFocus={show}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) hide();
      }}
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        ref={anchor}
        lang="en"
        aria-expanded={open}
        onClick={(e) => {
          if (!e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            show();
          }
        }}
      >
        {word}
      </a>
      {open && (
        <div
          className="wl-note"
          ref={box}
          role="region"
          aria-label={word + " 解析"}
          onPointerEnter={show}
        >
          <header>
            <strong lang="en">{word}</strong>
            <span className="wl-ipa">{pronunciation(word, phon)}</span>
          </header>
          <p>
            <b>{notes ? type : "…"}</b>
            {mean}
          </p>
          {notes && (
            <>
              <h3>相关词族</h3>
              <div className="wl-family">
                {family.length
                  ? family.map((x) => <span key={x}>{x}</span>)
                  : "暂无相关词形"}
              </div>
              {example ? (
                <>
                  <h3>例句</h3>
                  <p lang="en">{example}</p>
                </>
              ) : (
                <>
                  <h3>听辨例句</h3>
                  <p lang="en">
                    {contrast ? (
                      <>
                        Did the speaker say “<bdi>{word}</bdi>” or “{contrast}”?
                      </>
                    ) : (
                      <>Could you repeat the part just after “{word}”?</>
                    )}
                  </p>
                </>
              )}
            </>
          )}
          <a href={url} target="_blank" rel="noopener noreferrer">
            查看词典释义与例句 ↗
          </a>
        </div>
      )}
    </div>
  );
}
