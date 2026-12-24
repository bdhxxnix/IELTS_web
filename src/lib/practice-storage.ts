// localStorage persistence for writing practice sessions

import { studyStore } from "@/lib/study-store";

export interface PracticeSession {
  id: string;
  date: string;
  taskType: "task1" | "task2";
  promptId: string;
  essayText: string;
  wordCount: number;
  timeTakenSeconds: number;
  checklistScores: Record<string, boolean>;
}

export interface PracticeDraft {
  taskType: "task1" | "task2";
  promptId: string;
  essayText: string;
  startedAt: number;
  durationMinutes: number;
}

const HISTORY_KEY = "ielts-practice-history";
const DRAFT_KEY = "ielts-practice-draft";

// ─── History ────────────────────────────────────────────────────

export function savePracticeSession(session: PracticeSession): boolean {
  try {
    const history = loadPracticeHistory();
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

export function savePracticeDraft(draft: PracticeDraft): void {
  try {
    studyStore.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // Silently fail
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
