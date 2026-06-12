/**
 * lib/resume/ats-score.ts
 * Scores a parsed resume for ATS compatibility.
 * Returns score 0-100, strengths, missing keywords, and suggestions.
 */
import { detectResumeRole } from "./role-detector";
import type { ResumeRole } from "./role-detector";
import type { ParsedResume } from "./parser";

export interface ATSScore {
  score: number;
  strengths: string[];
  missingKeywords: string[];
  suggestions: string[];
}

/** Common ATS keywords expected in Indian tech fresher resumes */
const ROLE_KEYWORDS: Record<ResumeRole, string[]> = {
  software: [
    "java",
    "python",
    "javascript",
    "react",
    "node.js",
    "sql",
    "git",
  ],

  data: [
    "sql",
    "python",
    "excel",
    "tableau",
    "power bi",
    "analytics",
  ],

  business: [
    "communication",
    "excel",
    "sales",
    "operations",
  ],

  education: [
    "classroom",
    "lesson planning",
    "curriculum",
    "students",
  ],

  healthcare: [
    "patient care",
    "healthcare",
    "medical",
  ],

  general: [],
};

export function calculateATSScore(parsed: ParsedResume): ATSScore {
  let score = 0;
  const strengths: string[] = [];
  const missingKeywords: string[] = [];
  const suggestions: string[] = [];

  // 1. Contact info (15 pts)
  if (parsed.email) { score += 7; } else { suggestions.push("Add your email address to the resume."); }
  if (parsed.phone) { score += 5; } else { suggestions.push("Add a phone number — recruiters need it."); }
  if (parsed.name)  { score += 3; }

  // 2. Education (20 pts)
  if (parsed.education.length > 0) {
    score += 15;
    strengths.push("Education section present");
    if (parsed.education[0].college) score += 5;
  } else {
    suggestions.push("Add an Education section with degree, college, and year.");
  }

  // 3. Skills (25 pts)
  const skillCount = parsed.skills.length;
  if (skillCount >= 8) {
    score += 25;
    strengths.push("Strong skills section");
  } else if (skillCount >= 4) {
    score += 15;
    suggestions.push("Expand your skills section — aim for 8+ relevant technical skills.");
  } else {
    score += 5;
    suggestions.push("Your skills section is too thin. List all relevant technologies you know.");
  }

  // 4. Projects (25 pts)
  const projectCount = parsed.projects.length;
  if (projectCount >= 3) {
    score += 25;
    strengths.push("Good number of projects listed");
  } else if (projectCount >= 1) {
    score += 15;
    suggestions.push("Add more projects — 2 to 3 projects significantly improve ATS scores for freshers.");
  } else {
    suggestions.push("No projects found. Add at least 2 academic or personal projects with tech stack.");
  }

  // 5. Experience / Internship (10 pts)
  if (parsed.experience.length > 0) {
    score += 10;
    strengths.push("Work/internship experience present");
  } else {
    suggestions.push("Add internship experience if available. Even a 4-week internship helps.");
  }

  // 6. Certifications (5 pts)
  if (parsed.certifications.length > 0) {
    score += 5;
    strengths.push("Certifications listed");
  }

  // 7. Keyword check — find missing common keywords
  const skillsLower = parsed.skills.map((s) => s.toLowerCase());
  const projectText = parsed.projects.map((p) => p.description + " " + p.tech.join(" ")).join(" ").toLowerCase();
  const fullText = (skillsLower.join(" ") + " " + projectText);

  const role = detectResumeRole(parsed);
  const roleKeywords = ROLE_KEYWORDS[role] ?? [];

  for (const kw of roleKeywords){
    if (!fullText.includes(kw.toLowerCase())) {
      missingKeywords.push(kw);
    }
  }

  // Cap at top 6 missing
  const topMissing = missingKeywords.slice(0, 6);

  // Clamp score
  score = Math.max(0, Math.min(100, score));

  return {
    score,
    strengths,
    missingKeywords: topMissing,
    suggestions: suggestions.slice(0, 5),
  };
}
