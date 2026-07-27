"use client";

import { createContext, useContext, useCallback, useEffect, useRef } from "react";
import type { AssessmentData, DiagnosticResult } from "@/lib/types";
import { DEFAULT_ASSESSMENT } from "@/lib/types";
import {
  saveAssessmentDraft,
  loadAssessmentDraft,
  clearAssessmentDraft,
  saveAssessmentResult,
} from "@/lib/storage";
import { generateDiagnosticResult } from "@/lib/mock-data";
import { useLocalStorage } from "./useLocalStorage";

// ============================================
// Context
// ============================================

interface AssessmentContextValue {
  data: AssessmentData;
  updateData: (patch: Partial<AssessmentData>) => void;
  goToStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  submit: () => DiagnosticResult;
  reset: () => void;
}

export const AssessmentContext = createContext<AssessmentContextValue | null>(null);

export function useAssessmentContext() {
  const ctx = useContext(AssessmentContext);
  if (!ctx) {
    throw new Error("useAssessmentContext must be used within AssessmentProvider");
  }
  return ctx;
}

// ============================================
// Provider
// ============================================

export function AssessmentProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useLocalStorage<AssessmentData>(
    "ielts-assessment-draft",
    DEFAULT_ASSESSMENT,
  );
  const dataRef = useRef(data);
  dataRef.current = data;

  // Set startedAt on first mount if blank
  useEffect(() => {
    if (!data.startedAt) {
      setData((prev) => ({ ...prev, startedAt: new Date().toISOString() }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateData = useCallback(
    (patch: Partial<AssessmentData>) => {
      setData((prev) => ({ ...prev, ...patch }));
    },
    [setData],
  );

  const goToStep = useCallback(
    (step: number) => {
      setData((prev) => ({ ...prev, currentStep: Math.max(1, Math.min(6, step)) }));
    },
    [setData],
  );

  const nextStep = useCallback(() => {
    setData((prev) => ({
      ...prev,
      currentStep: Math.min(6, prev.currentStep + 1),
    }));
  }, [setData]);

  const prevStep = useCallback(() => {
    setData((prev) => ({
      ...prev,
      currentStep: Math.max(1, prev.currentStep - 1),
    }));
  }, [setData]);

  const submit = useCallback((): DiagnosticResult => {
    const result = generateDiagnosticResult(dataRef.current);
    setData((prev) => ({
      ...prev,
      isComplete: true,
      completedAt: new Date().toISOString(),
    }));
    saveAssessmentResult(result);
    return result;
  }, [setData]);

  const reset = useCallback(() => {
    clearAssessmentDraft();
    setData({ ...DEFAULT_ASSESSMENT, startedAt: new Date().toISOString() });
  }, [setData]);

  return (
    <AssessmentContext.Provider
      value={{ data, updateData, goToStep, nextStep, prevStep, submit, reset }}
    >
      {children}
    </AssessmentContext.Provider>
  );
}
