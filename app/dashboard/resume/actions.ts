"use server";

import { analyzeResume } from "@/lib/gemini";
import { extractResumeText } from "@/lib/resume/extract";
import { parseResume } from "@/lib/resume/parser";
import { calculateATSScore } from "@/lib/resume/ats-score";
import { createClient } from "@/lib/supabase/server";
import { canUploadResume, incrementResumeUsage } from "@/lib/billing";
import type { ParsedResume } from "@/lib/resume/parser";
import type { ATSScore } from "@/lib/resume/ats-score";
import type { ResumeAnalysis } from "@/lib/gemini";

export interface FullAnalysisResult {
aiAnalysis: ResumeAnalysis;
parsedResume: ParsedResume;
atsScore: ATSScore;
rawText: string;
plan: string;
}

type ActionResult =
| { success: true; data: FullAnalysisResult }
| { success: false; error: string };

export async function analyzeResumeAction(
formData: FormData
): Promise<ActionResult> {
try {
const supabase = createClient();

const {
  data: { user },
} = await supabase.auth.getUser();

if (!user) {
  return {
    success: false,
    error: "Please log in first.",
  };
}

// Check billing limit via profiles table
const { allowed, reason } = await canUploadResume(user.id);

if (!allowed) {
  return {
    success: false,
    error: reason ?? "Upload limit reached.",
  };
}

// Get current subscription plan
const { data: subscription } = await (supabase as any)
  .from("subscriptions")
  .select("plan")
  .eq("user_id", user.id)
  .single();

const currentPlan = subscription?.plan ?? "free";

const file = formData.get("file");

if (!file || !(file instanceof File)) {
  return {
    success: false,
    error: "No file uploaded.",
  };
}

if (file.size > 5 * 1024 * 1024) {
  return {
    success: false,
    error: "File too large. Max 5MB.",
  };
}

const validTypes = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

if (!validTypes.includes(file.type)) {
  return {
    success: false,
    error: "Only PDF and DOCX files are accepted.",
  };
}

const text = await extractResumeText(file);

if (!text || text.length < 50) {
  return {
    success: false,
    error:
      "Could not extract text from the file. Try a different PDF.",
  };
}

const parsedResume = parseResume(text);
const atsScore = calculateATSScore(parsedResume);
const aiAnalysis = await analyzeResume(text);

// Increment usage counter (non-blocking)
incrementResumeUsage(user.id).catch(console.error);

// Save analysis to DB
const { error } = await (supabase as any)
  .from("resume_analyses")
  .insert([
    {
      user_id: user.id,
      file_name: file.name,
      score: aiAnalysis.score,
      summary: aiAnalysis.summary,
      matched_skills: aiAnalysis.matchedSkills,
      missing_skills: aiAnalysis.missingSkills,
      suggestions: aiAnalysis.suggestions,
    },
  ]);

if (error) {
  console.error("[resume insert error]", error);
}

return {
  success: true,
  data: {
    aiAnalysis,
    parsedResume,
    atsScore,
    rawText: text,
    plan: currentPlan,
  },
};


} catch (error: any) {
console.error("[analyzeResumeAction]", error);


return {
  success: false,
  error:
    error?.message ??
    "Resume analysis failed. Please try again.",
};


}
}
