"use client";

import { useCallback, useEffect, useRef } from "react";

export function DictationEmbed() {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => () => cleanupRef.current?.(), []);

  const fitContent = useCallback(() => {
    const frame = frameRef.current;
    const doc = frame?.contentDocument;
    if (!frame || !doc) return;
    cleanupRef.current?.();

    const resize = () => {
      const main = doc.querySelector<HTMLElement>(".main");
      const activeScreen = doc.querySelector<HTMLElement>(".screen.on");
      // Document scrollHeight follows the iframe viewport itself and creates a
      // feedback loop. Measure only the active screen's intrinsic content.
      const height = (main?.offsetTop ?? 0) + (activeScreen?.scrollHeight ?? 0) + 2;
      frame.style.height = `${height}px`;
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(doc.documentElement);
    if (doc.body) observer.observe(doc.body);
    const interval = window.setInterval(resize, 300);
    frame.contentWindow?.addEventListener("resize", resize);
    cleanupRef.current = () => {
      observer.disconnect();
      window.clearInterval(interval);
      frame.contentWindow?.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <iframe
      ref={frameRef}
      title="王陆语料库听写练习"
      src="/IELTS_web/listening/dictation/tool.html"
      onLoad={fitContent}
      scrolling="no"
      className="block w-full border-0 bg-white"
      style={{ minHeight: "calc(100dvh - 196px)" }}
    />
  );
}
