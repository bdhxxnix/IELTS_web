// ============================================
// Analytics Event Hooks — Prepared, Not Active
//
// These hooks provide a structured interface for
// tracking user events. In the prototype, they are
// no-ops. Replace the mock implementation with a
// real analytics provider (e.g., Vercel Analytics,
// Google Analytics, Plausible) when ready.
// ============================================

import { ANALYTICS_EVENTS } from "@/lib/constants";

export interface AnalyticsPayload {
  name: string;
  properties?: Record<string, string | number | boolean>;
}

/**
 * Track an analytics event.
 * Currently a no-op. Replace with real implementation.
 */
export function trackEvent(name: string, properties?: Record<string, string | number | boolean>): void {
  // TODO: Replace with real analytics implementation
  if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
    console.log(`[Analytics] ${name}`, properties ?? {});
  }
}

// ============================================
// Pre-built event trackers for each CTA/action
// ============================================

export function trackHeroAssessmentClick() {
  trackEvent(ANALYTICS_EVENTS.HERO_ASSESSMENT_CLICK);
}

export function trackAssessmentStart() {
  trackEvent(ANALYTICS_EVENTS.ASSESSMENT_START);
}

export function trackAssessmentStepComplete(step: number) {
  trackEvent(ANALYTICS_EVENTS.ASSESSMENT_STEP_COMPLETE, { step });
}

export function trackWritingUpload() {
  trackEvent(ANALYTICS_EVENTS.WRITING_UPLOAD);
}

export function trackSpeakingRecordingComplete(durationMs: number) {
  trackEvent(ANALYTICS_EVENTS.SPEAKING_RECORDING_COMPLETE, { durationMs });
}

export function trackAssessmentSubmit() {
  trackEvent(ANALYTICS_EVENTS.ASSESSMENT_SUBMIT);
}

export function trackResultView() {
  trackEvent(ANALYTICS_EVENTS.RESULT_VIEW);
}

export function trackEssayServiceClick() {
  trackEvent(ANALYTICS_EVENTS.ESSAY_SERVICE_CLICK);
}

export function trackSpeakingServiceClick() {
  trackEvent(ANALYTICS_EVENTS.SPEAKING_SERVICE_CLICK);
}

export function trackOneToOneClick() {
  trackEvent(ANALYTICS_EVENTS.ONE_TO_ONE_CLICK);
}

export function trackPricingView() {
  trackEvent(ANALYTICS_EVENTS.PRICING_VIEW);
}

export function trackFAQOpen(questionId: string) {
  trackEvent(ANALYTICS_EVENTS.FAQ_OPEN, { questionId });
}

export function trackConsultationSubmit() {
  trackEvent(ANALYTICS_EVENTS.CONSULTATION_SUBMIT);
}

// All analytics hook stubs follow the same pattern:
// 1. Define the event name in ANALYTICS_EVENTS (constants.ts)
// 2. Create a typed track function here
// 3. Call from the component at the appropriate interaction point
// 4. Replace mock implementation when backend analytics is ready
