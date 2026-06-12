import type { ParsedResume } from "./parser";

export type ResumeRole =
  | "software"
  | "data"
  | "business"
  | "education"
  | "healthcare"
  | "general";

const ROLE_KEYWORDS: Record<ResumeRole, string[]> = {
  software: [
    "javascript",
    "typescript",
    "react",
    "node",
    "java",
    "python",
    "sql",
    "api",
    "html",
    "css",
  ],

  data: [
    "sql",
    "python",
    "excel",
    "tableau",
    "power bi",
    "analytics",
    "pandas",
    "numpy",
  ],

  business: [
    "sales",
    "marketing",
    "communication",
    "excel",
    "management",
    "operations",
  ],

  education: [
    "teaching",
    "childcare",
    "lesson",
    "students",
    "classroom",
    "curriculum",
  ],

  healthcare: [
    "patient",
    "healthcare",
    "clinical",
    "care",
    "medical",
    "nursing",
  ],

  general: [],
};

export function detectResumeRole(
  parsed: ParsedResume
): ResumeRole {
  const text = [
    parsed.skills.join(" "),
    parsed.projects.map((p) => p.description).join(" "),
    parsed.experience.map((e) => e.role + " " + e.company).join(" "),
  ]
    .join(" ")
    .toLowerCase();

  let best: ResumeRole = "general";
  let score = 0;

  for (const [role, words] of Object.entries(ROLE_KEYWORDS)) {
    let hits = 0;

    for (const word of words) {
      if (text.includes(word)) hits++;
    }

    if (hits > score) {
      score = hits;
      best = role as ResumeRole;
    }
  }

  return best;
}