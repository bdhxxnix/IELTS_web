"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Timer, Pause } from "@phosphor-icons/react";

interface PracticeTimerProps {
  durationMinutes: number;
  elapsedSeconds?: number;
  running: boolean;
  onTimeUp: () => void;
  className?: string;
}

export function PracticeTimer({
  durationMinutes,
  elapsedSeconds = 0,
  running,
  onTimeUp,
  className = "",
}: PracticeTimerProps) {
  const totalSeconds = Math.max(1, durationMinutes * 60 - elapsedSeconds);
  const [remaining, setRemaining] = useState(totalSeconds);
  const onTimeUpRef = useRef(onTimeUp);
  onTimeUpRef.current = onTimeUp;

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          // Fire onTimeUp on next tick to avoid state update during render
          setTimeout(() => onTimeUpRef.current(), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [running]);

  // Reset when durationMinutes changes
  useEffect(() => {
    setRemaining(totalSeconds);
  }, [totalSeconds]);

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  const display = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  const isWarning = remaining <= 300 && remaining > 60; // 5 min
  const isUrgent = remaining <= 60; // 1 min

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-mono font-semibold tabular-nums ${className} ${
        isUrgent
          ? "bg-red-100 text-red-600 animate-pulse"
          : isWarning
            ? "bg-amber-100 text-amber-700"
            : "bg-slate-100 text-slate-600"
      }`}
    >
      {running ? (
        <Timer size={16} weight="duotone" />
      ) : (
        <Pause size={16} weight="duotone" />
      )}
      {display}
    </div>
  );
}
