"use server";

import { analyzeJobDescriptionMatch } from "@/lib/gemini";
import type { ParsedResume } from "@/lib/resume/parser";
import type { JDMatchAnalysis } from "@/lib/gemini";

export async function matchJDAction(
  parsedResume: ParsedResume,
  jd: string,
  rawText: string
): Promise<JDMatchAnalysis> {
  try {
    // Use raw resume text so AI sees the full content, not just parsed fields.
    // Fall back to a structured summary if rawText is empty.
    const resumeContent = rawText.trim().length > 100
      ? rawText
      : buildSummary(parsedResume);

    return await analyzeJobDescriptionMatch(resumeContent, jd);
  } catch {
    return {
      matchPercent: 0,
      matched: [],
      missing: [],
      recommendation: "Could not analyze this job description.",
    };
  }
}

function buildSummary(parsed: ParsedResume): string {
  const lines: string[] = [];
  if (parsed.name)  lines.push(`Name: ${parsed.name}`);
  if (parsed.education.length > 0)
    lines.push("Education: " + parsed.education.map(e => `${e.degree} ${e.college}`).join(", "));
  if (parsed.skills.length > 0)
    lines.push("Skills: " + parsed.skills.join(", "));
  if (parsed.experience.length > 0)
    lines.push("Experience: " + parsed.experience.map(e => `${e.role} at ${e.company}`).join(", "));
  if (parsed.projects.length > 0)
    lines.push("Projects: " + parsed.projects.map(p => p.title).join(", "));
  return lines.join("\n");
}
