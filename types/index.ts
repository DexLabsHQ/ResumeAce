/**
 * types/index.ts
 * Centralised type definitions for ResumeAce AI.
 */

/** Navigation link */
export interface NavLink {
  label: string;
  href: string;
}

/** Feature card definition */
export interface Feature {
  title: string;
  description: string;
  iconName: string;
  color: string;
  iconColor: string;
}

/** Pricing plan definition */
export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
  badge?: string;
}

/** FAQ item definition */
export interface FAQItem {
  question: string;
  answer: string;
}

/** Re-export resume types for convenience */
export type { ParsedResume } from "@/lib/resume/parser";
export type { ATSScore } from "@/lib/resume/ats-score";
export type { JobMatch } from "@/lib/resume/keyword-match";
export type { ResumeAnalysis } from "@/lib/gemini";
