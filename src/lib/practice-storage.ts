// localStorage persistence for writing practice sessions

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

export function savePracticeSession(session: PracticeSession): void {
  try {
    const history = loadPracticeHistory();
    history.push(session);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch {
    // Silently fail — storage full or unavailable
  }
}

export function loadPracticeHistory(): PracticeSession[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as PracticeSession[];
  } catch {
    return [];
  }
}

export function clearPracticeHistory(): void {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // Silently fail
  }
}

// ─── Draft (auto-save) ──────────────────────────────────────────

export function savePracticeDraft(draft: PracticeDraft): void {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // Silently fail
  }
}

export function loadPracticeDraft(): PracticeDraft | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PracticeDraft;
  } catch {
    return null;
  }
}

export function clearPracticeDraft(): void {
  try {
    localStorage.removeItem(DRAFT_KEY);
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
