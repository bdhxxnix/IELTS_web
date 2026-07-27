import type { AssessmentData, DiagnosticResult } from "@/lib/types";

const ASSESSMENT_DRAFT_KEY = "ielts-assessment-draft";
const ASSESSMENT_RESULT_KEY = "ielts-assessment-result";

// ============================================
// Assessment Draft
// ============================================

export function saveAssessmentDraft(data: AssessmentData): void {
  try {
    const serialized = JSON.stringify(data);
    localStorage.setItem(ASSESSMENT_DRAFT_KEY, serialized);
  } catch {
    // localStorage full or unavailable — silently fail for prototype
  }
}

export function loadAssessmentDraft(): AssessmentData | null {
  try {
    const raw = localStorage.getItem(ASSESSMENT_DRAFT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AssessmentData;
  } catch {
    return null;
  }
}

export function clearAssessmentDraft(): void {
  try {
    localStorage.removeItem(ASSESSMENT_DRAFT_KEY);
  } catch {
    // silently fail
  }
}

// ============================================
// Assessment Result
// ============================================

export function saveAssessmentResult(result: DiagnosticResult): void {
  try {
    localStorage.setItem(ASSESSMENT_RESULT_KEY, JSON.stringify(result));
  } catch {
    // silently fail
  }
}

export function loadAssessmentResult(): DiagnosticResult | null {
  try {
    const raw = localStorage.getItem(ASSESSMENT_RESULT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as DiagnosticResult;
  } catch {
    return null;
  }
}

export function clearAssessmentResult(): void {
  try {
    localStorage.removeItem(ASSESSMENT_RESULT_KEY);
  } catch {
    // silently fail
  }
}
