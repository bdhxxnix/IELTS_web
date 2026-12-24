"use client";

import { studyStore } from "@/lib/study-store";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Highlighter, NotePencil, Trash, X } from "@phosphor-icons/react";
import "./annotations.css";

export type Mark = { start: number; quote: string; yellow?: boolean; note?: string };
type Popup = { mark: Mark; x: number; y: number; editing: boolean };
const controls = "input, textarea, select, label, .review-columns h4, .exam-field, .review-answer, [contenteditable]";

// Count only stable prompt text. Grading feedback and answer options can change.
function indexText(root: HTMLElement) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const runs = [];
  let text = "";
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (node.parentElement?.closest(controls)) continue;
    const start = text.length;
    text += node.textContent;
    runs.push({ node, start, end: text.length });
  }
  return { runs, text };
}

function selectedMark(root: HTMLElement) {
  const selection = window.getSelection();
  if (!selection?.rangeCount || selection.isCollapsed) return;
  const range = selection.getRangeAt(0);
  if (!root.contains(range.commonAncestorContainer)) return;
  const { runs, text } = indexText(root);
  const hits = runs.filter(run => range.intersectsNode(run.node));
  const first = hits[0], last = hits.at(-1);
  if (!first || !last) return;
  const start = first.start + (first.node === range.startContainer ? range.startOffset : 0);
  const end = last.node === range.endContainer ? last.start + range.endOffset : last.end;
  const quote = text.slice(start, end);
  if (quote.trim()) return { start, quote };
}

function paint(root: HTMLElement, marks: Mark[]) {
  const { runs, text } = indexText(root);
  const painted: { mark: Mark; range: Range; layer: Highlight }[] = [];
  for (const mark of marks) {
    if (!text.startsWith(mark.quote, mark.start)) continue;
    const name = mark.note ? (mark.yellow ? "marked-note" : "study-note") : "study-marker";
    const layer = CSS.highlights.get(name) ?? new Highlight();
    CSS.highlights.set(name, layer);
    const end = mark.start + mark.quote.length;
    for (const run of runs) {
      if (run.end <= mark.start || run.start >= end) continue;
      const range = new Range();
      range.setStart(run.node, Math.max(0, mark.start - run.start));
      range.setEnd(run.node, Math.min(run.end, end) - run.start);
      layer.add(range);
      painted.push({ mark, range, layer });
    }
  }
  return painted;
}

const storageKey = (scope: string) => "ielts:marks:" + scope;

export function clearMarks(scope: string) {
  try { studyStore.removeItem(storageKey(scope)); } catch { /* Session only. */ }
}

export function readMarks(scope: string): Mark[] {
  try {
    const saved = JSON.parse(studyStore.getItem(storageKey(scope)) || "[]");
    return Array.isArray(saved) ? saved.filter(m => Number.isInteger(m?.start) &&
      typeof m.quote === "string" && (m.yellow || typeof m.note === "string")) : [];
  } catch { return []; }
}

// Mount as the last child of each independently selectable passage or question set.
type AnnotationProps = {
  scope: string;
  initial?: Mark[];
  onChange?: (scope: string, marks: Mark[]) => void;
  readOnly?: boolean;
};

export function Annotations(props: AnnotationProps) {
  return <AnnotationLayer key={props.scope} {...props} />;
}

function AnnotationLayer({ scope, initial, onChange, readOnly }: AnnotationProps) {
  const anchor = useRef<HTMLTemplateElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [marks, setMarks] = useState<Mark[]>(() => initial ?? readMarks(scope));
  const [popup, setPopup] = useState<Popup | null>(null);

  useEffect(() => {
    const root = anchor.current!.parentElement!;
    if (!CSS.highlights) return;
    const painted = paint(root, marks);
    function open(event: MouseEvent) {
      if (!(event.target instanceof Element) || event.target.closest(controls)) return;
      const x = event.clientX, y = event.clientY;
      const editing = readOnly || event.type === "click";
      if (editing && !window.getSelection()?.isCollapsed) return;
      const selected = editing ? undefined : selectedMark(root);
      const hit = painted.find(({ range, mark }) => (!editing || mark.note) &&
        Array.from(range.getClientRects()).some(r => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom));
      const mark = selected ? marks.find(m => m.start === selected.start && m.quote === selected.quote) ?? selected : hit?.mark;
      if (!mark) return;
      event.preventDefault();
      event.stopPropagation();
      setPopup({ mark, x, y, editing });
    }
    root.addEventListener("contextmenu", open);
    root.addEventListener("click", open);
    return () => {
      root.removeEventListener("contextmenu", open);
      root.removeEventListener("click", open);
      painted.forEach(({ layer, range }) => layer.delete(range));
    };
  }, [marks, readOnly]);

  useLayoutEffect(() => {
    if (!popup || !panel.current) return;
    const box = panel.current;
    const fit = (at: number, size: number, limit: number) => Math.max(8, Math.min(at, limit - size - 8));
    box.style.left = fit(popup.x, box.offsetWidth, innerWidth) + "px";
    box.style.top = fit(popup.y + 10, box.offsetHeight, innerHeight) + "px";
    box.querySelector<HTMLElement>(popup.editing ? "textarea" : "button")?.focus({ preventScroll: true });
    function close(event: Event) {
      if (event.target instanceof Node && box.contains(event.target)) return;
      setPopup(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.isComposing) return;
      event.stopPropagation();
      setPopup(null);
    }
    window.addEventListener("keydown", escape, true);
    window.addEventListener("pointerdown", close, true);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("keydown", escape, true);
      window.removeEventListener("pointerdown", close, true);
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [popup]);

  function update(mark: Mark, changes: Partial<Mark>) {
    const next = marks.filter(m => m.start !== mark.start || m.quote !== mark.quote);
    const changed = { ...mark, ...changes };
    if (changed.yellow || changed.note?.trim()) next.push(changed);
    setMarks(next);
    onChange?.(scope, next);
    try { studyStore.setItem(storageKey(scope), JSON.stringify(next)); } catch { /* Session only. */ }
  }

  const mark = popup?.mark;
  return <>
    <template ref={anchor} />
    {popup && mark && createPortal(
      <div ref={panel} lang="zh-CN" role="dialog" aria-label={popup.editing ? "便签" : "文本标注"}
        className={"study-annotation" + (popup.editing ? " sticky-paper" : "")}>
        {popup.editing ? <>
          <header><strong>便签</strong>
            {!readOnly && <button aria-label="删除便签" onClick={() => { update(mark, { note: "" }); setPopup(null); }}><Trash /></button>}
            <button aria-label="关闭便签" onClick={() => setPopup(null)}><X /></button>
          </header>
          <textarea readOnly={readOnly} key={mark.start} aria-label="便签内容" placeholder="写下你的笔记…" defaultValue={mark.note}
            onChange={event => update(mark, { note: event.target.value })} />
        </> : <>
          <button onClick={() => {
            window.getSelection()?.removeAllRanges();
            update(mark, { yellow: !mark.yellow });
            setPopup(null);
          }}><Highlighter weight="duotone" />{mark.yellow ? "取消高亮" : "高亮"}</button>
          <button onClick={() => {
            window.getSelection()?.removeAllRanges();
            setPopup({ ...popup, editing: true });
          }}><NotePencil />{mark.note ? "编辑便签" : "添加便签"}</button>
        </>}
      </div>, anchor.current?.closest("dialog") ?? document.body)}
  </>;
}
