// localStorage persistence for writing practice sessions

import type { parseAssessment } from "@/lib/essay-grader";
import { studyStore } from "@/lib/study-store";

export type EssayResult = NonNullable<ReturnType<typeof parseAssessment>> & {
  chart?: boolean;
  edits?: { original: string; revision: string; reason: string }[];
  rewrite?: string;
};

export interface PracticeSession {
  id: string;
  date: string;
  taskType: "task1" | "task2";
  promptId: string;
  essayText: string;
  wordCount: number;
  timeTakenSeconds: number;
  assessment?: EssayResult;
  checklistScores: Record<string, boolean>;
}

export interface PracticeDraft {
  taskType: "task1" | "task2";
  promptId: string;
  essayText: string;
  startedAt: number;
  elapsedSeconds?: number;
  durationMinutes: number;
}

const HISTORY_KEY = "ielts-practice-history";
const DRAFT_KEY = "ielts-practice-draft";

// ─── History ────────────────────────────────────────────────────

export function savePracticeSession(session: PracticeSession): boolean {
  try {
    const history = loadPracticeHistory();
    const existing = history.findLastIndex(item =>
      item.promptId === session.promptId && item.essayText === session.essayText);
    if (existing >= 0 && (session.assessment || history[existing].assessment)) {
      const previous = history.splice(existing, 1)[0];
      session = { ...previous, ...session, assessment: session.assessment ?? previous.assessment,
        timeTakenSeconds: session.timeTakenSeconds || previous.timeTakenSeconds };
    }
    history.push(session);
    studyStore.setItem(HISTORY_KEY, JSON.stringify(history));
    return true;
  } catch {
    return false;
  }
}

export function loadPracticeHistory(): PracticeSession[] {
  try {
    const raw = studyStore.getItem(HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as PracticeSession[];
  } catch {
    return [];
  }
}

export function clearPracticeHistory(): void {
  try {
    studyStore.removeItem(HISTORY_KEY);
  } catch {
    // Silently fail
  }
}

// ─── Draft (auto-save) ──────────────────────────────────────────

export function savePracticeDraft(draft: PracticeDraft): boolean {
  try {
    studyStore.setItem(DRAFT_KEY, JSON.stringify(draft));
    return true;
  } catch {
    return false;
  }
}

export function loadPracticeDraft(): PracticeDraft | null {
  try {
    const raw = studyStore.getItem(DRAFT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PracticeDraft;
  } catch {
    return null;
  }
}

export function clearPracticeDraft(): void {
  try {
    studyStore.removeItem(DRAFT_KEY);
  } catch {
    // Silently fail
  }
}

// ─── Helpers ────────────────────────────────────────────────────

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function generateSessionId(): string {
  return `ps_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}
