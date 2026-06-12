/**
 * lib/constants.ts
 * App-wide constants for ResumeAce AI.
 * Centralised here so they are easy to update.
 */

export const SITE_NAME = "ResumeAce AI";
export const SITE_URL  = "https://resume-ace-eight.vercel.app"; // Update on deployment

export const SEO = {
  title:       `${SITE_NAME} — AI Resume Checker for Indian Students & Freshers`,
  description: "AI-powered resume checker for Indian students and freshers. Get ATS score, missing keywords, and interview questions instantly.",
  keywords: [
    "resume checker india",
    "ATS score india",
    "freshers resume",
    "AI resume",
    "BCA MCA resume",
    "job seeker india",
  ],
} as const;

/** Premium plan pricing in INR */
export const PREMIUM_PRICE_INR = 149;

/** Free plan daily check limit */
export const FREE_DAILY_CHECKS = 3;
