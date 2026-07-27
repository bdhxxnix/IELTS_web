// Core types for the IELTS prep platform

// ============================================
// Assessment
// ============================================

export interface AssessmentData {
  // Step 1: Target
  currentScore: number | null;
  targetScore: number | null;
  examDate: string | null; // ISO date string
  purpose: string | null;

  // Step 2: Scores
  listeningScore: number | "not_taken" | null;
  readingScore: number | "not_taken" | null;
  writingScore: number | "not_taken" | null;
  speakingScore: number | "not_taken" | null;

  // Step 3: Preparation
  weeklyHours: string | null;
  prepDuration: string | null;
  mainDifficulty: string | null;
  preferredService: string | null;

  // Step 4: Diagnostic type
  diagnosticType: "writing" | "speaking" | "planning" | null;

  // Step 5A: Writing submission
  writingText: string | null;
  writingFileName: string | null;
  writingPrompt: string | null;

  // Step 5B: Speaking submission
  audioDurationMs: number | null;
  audioFileName: string | null;
  speakingPrompt: string | null;

  // Step 6: Consent
  consentGiven: boolean;

  // Meta
  currentStep: number;
  isComplete: boolean;
  startedAt: string | null;
  completedAt: string | null;
}

export const DEFAULT_ASSESSMENT: AssessmentData = {
  currentScore: null,
  targetScore: null,
  examDate: null,
  purpose: null,
  listeningScore: null,
  readingScore: null,
  writingScore: null,
  speakingScore: null,
  weeklyHours: null,
  prepDuration: null,
  mainDifficulty: null,
  preferredService: null,
  diagnosticType: null,
  writingText: null,
  writingFileName: null,
  writingPrompt: null,
  audioDurationMs: null,
  audioFileName: null,
  speakingPrompt: null,
  consentGiven: false,
  currentStep: 1,
  isComplete: false,
  startedAt: null,
  completedAt: null,
};

// ============================================
// Diagnostic Result
// ============================================

export interface SkillProfile {
  name: string;
  score: number;
  maxScore: number;
}

export interface Bottleneck {
  type: "critical" | "warning" | "good";
  title: string;
  description: string;
}

export interface PriorityItem {
  rank: number;
  title: string;
  description: string;
}

export interface ServiceRecommendation {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface DiagnosticResult {
  currentLevel: number;
  targetScore: number;
  scoreGap: number;
  daysUntilExam: number;
  weeklyHours: string;
  skillProfile: SkillProfile[];
  mainBottleneck: Bottleneck;
  secondaryBottleneck: Bottleneck;
  recurringProblem: Bottleneck;
  mostUrgentPriority: string;
  priorityPlan: PriorityItem[];
  recommendedWeeklyWorkload: string;
  serviceRecommendations: ServiceRecommendation[];
  disclaimer: string;
}

// ============================================
// Services
// ============================================

export interface ServiceFeature {
  text: string;
  included: boolean;
}

export interface ServicePricing {
  name: string;
  subtitle?: string;
  price: string;
  period?: string;
  features: ServiceFeature[];
  ctaLabel: string;
  ctaHref: string;
  isFeatured?: boolean;
  isFree?: boolean;
}

// ============================================
// Testimonials
// ============================================

export interface Testimonial {
  id: string;
  nickname: string;
  startScore: number;
  targetScore: number;
  finalScore: number | null;
  duration: string;
  service: string;
  quote: string;
  isPlaceholder: boolean;
}

// ============================================
// FAQ
// ============================================

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

// ============================================
// Analytics
// ============================================

export interface AnalyticsEvent {
  name: string;
  properties?: Record<string, string | number | boolean>;
  timestamp?: string;
}
