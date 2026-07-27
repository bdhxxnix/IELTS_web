"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useRouter } from "next/navigation";
import { useAssessmentContext } from "@/hooks/useAssessment";
import { StepIndicator } from "./StepIndicator";
import { StepTarget } from "./StepTarget";
import { StepScores } from "./StepScores";
import { StepPrep } from "./StepPrep";
import { StepDiagnostic } from "./StepDiagnostic";
import { StepWriting } from "./StepWriting";
import { StepSpeaking } from "./StepSpeaking";
import { StepConsent } from "./StepConsent";
import { Button } from "@/components/shared/Button";
import {
  step1Schema,
  step2Schema,
  step3Schema,
  step4Schema,
  step5aSchema,
  step6Schema,
} from "@/lib/assessment-schema";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";

const stepSchemas = [
  step1Schema,
  step2Schema,
  step3Schema,
  step4Schema,
  step5aSchema,
  step6Schema,
];

const stepComponents = [
  StepTarget,
  StepScores,
  StepPrep,
  StepDiagnostic,
  StepWriting,
  StepConsent,
];

export function AssessmentForm() {
  const { data, updateData, nextStep, prevStep, submit } = useAssessmentContext();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  // Determine which step 5 to show
  const activeStepIndex = data.currentStep - 1;
  let StepComponent = stepComponents[Math.min(activeStepIndex, 5)];

  // Override step 5 based on diagnostic type
  if (data.currentStep === 5) {
    if (data.diagnosticType === "speaking") {
      StepComponent = StepSpeaking;
    } else if (data.diagnosticType === "planning") {
      // Skip to step 6 for planning-only
      if (data.currentStep === 5) {
        updateData({ currentStep: 6 });
      }
    }
  }

  const handleContinue = () => {
    setErrors({});

    // Skip validation for step 5B (speaking — audio is in-memory)
    if (data.currentStep === 5 && data.diagnosticType === "speaking") {
      nextStep();
      return;
    }

    const schema = stepSchemas[Math.min(data.currentStep - 1, 5)];

    // Build the data object for the current step
    const stepData = getStepData(data);
    const result = schema.safeParse(stepData);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((e) => {
        const field = e.path[0] as string;
        fieldErrors[field] = e.message;
      });
      setErrors(fieldErrors);
      return;
    }

    if (data.currentStep === 6) {
      handleSubmit();
    } else {
      nextStep();
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    // Simulate processing delay
    await new Promise((r) => setTimeout(r, 1500));
    submit();
    router.push("/assessment/result");
  };

  return (
    <div className="mx-auto max-w-2xl">
      <StepIndicator currentStep={data.currentStep} className="mb-10" />

      <AnimatePresence mode="wait">
        <motion.div
          key={data.currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <StepComponent
            data={data}
            updateData={updateData}
            errors={errors}
          />
        </motion.div>
      </AnimatePresence>

      {/* Navigation buttons */}
      <div className="mt-10 flex items-center justify-between">
        {data.currentStep > 1 ? (
          <Button variant="secondary" onClick={prevStep}>
            <ArrowLeft size={18} className="mr-1.5" />
            上一步
          </Button>
        ) : (
          <div />
        )}

        <Button
          variant={data.currentStep === 6 ? "cta" : "primary"}
          onClick={handleContinue}
          disabled={submitting}
        >
          {submitting ? (
            <>
              <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              正在生成诊断报告...
            </>
          ) : data.currentStep === 6 ? (
            "提交诊断"
          ) : (
            <>
              继续
              <ArrowRight size={18} className="ml-1.5" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

/** Extract the relevant fields for the current step's validation */
function getStepData(data: ReturnType<typeof useAssessmentContext>["data"]) {
  switch (data.currentStep) {
    case 1:
      return {
        currentScore: data.currentScore,
        targetScore: data.targetScore,
        examDate: data.examDate,
        purpose: data.purpose,
      };
    case 2:
      return {
        listeningScore: data.listeningScore,
        readingScore: data.readingScore,
        writingScore: data.writingScore,
        speakingScore: data.speakingScore,
      };
    case 3:
      return {
        weeklyHours: data.weeklyHours,
        prepDuration: data.prepDuration,
        mainDifficulty: data.mainDifficulty,
      };
    case 4:
      return { diagnosticType: data.diagnosticType };
    case 5:
      return {
        writingText: data.writingText,
        writingFileName: data.writingFileName,
      };
    case 6:
      return { consentGiven: data.consentGiven };
    default:
      return {};
  }
}
