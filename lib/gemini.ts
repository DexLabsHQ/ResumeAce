/**
 * lib/gemini.ts
 */

import Groq from "groq-sdk";
import type { ParsedResume } from "@/lib/resume/parser";

const GROQ_API_KEY = process.env.GROQ_API_KEY ?? "";

// Lazy client — only throws if actually called without a key
function getGroq() {
  if (!GROQ_API_KEY) throw new Error("GROQ_API_KEY is not set in .env.local");
  return new Groq({ apiKey: GROQ_API_KEY });
}

const SYSTEM_PROMPT = `
You are an ATS resume reviewer for Indian students and freshers.

Analyze the resume realistically.

IMPORTANT:
- Base your answer ONLY on actual resume text.
- Do not invent experience.
- Keep answers concise.
- Avoid generic filler.
- Be highly consistent.

CONSISTENCY RULES:
- If same resume is analyzed multiple times,
score should remain nearly identical.
- Score variance allowed: ±3 maximum.

SCORING WEIGHTS:
- Structure / formatting = 30%
- Keyword relevance = 30%
- Experience clarity = 20%
- ATS readability = 20%

Return ONLY valid JSON:

{
  "score": number,
  "matchedSkills": string[],
  "missingSkills": string[],
  "suggestions": string[],
  "summary": string
}

Rules:

score:
- integer
- 0–100

matchedSkills:
- max 8

missingSkills:
- role relevant only
- max 6

suggestions:
- max 5

summary:
- exactly 2 sentences

No markdown.
JSON only.
`;

export interface ResumeAnalysis {
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
  suggestions: string[];
  summary: string;
}

export interface JDMatchAnalysis {
  matchPercent: number;
  matched: string[];
  missing: string[];
  recommendation: string;
}

function safeParse(
  raw: string
): ResumeAnalysis {
  const cleaned =
    raw.trim();

  const first =
    cleaned.indexOf("{");

  const last =
    cleaned.lastIndexOf(
      "}"
    );

  const json =
    cleaned.slice(
      first,
      last + 1
    );

  const parsed =
    JSON.parse(
      json
    ) as ResumeAnalysis;

  parsed.score =
    Math.max(
      0,
      Math.min(
        100,
        Math.round(
          parsed.score
        )
      )
    );

  parsed.matchedSkills ??=
    [];

  parsed.missingSkills ??=
    [];

  parsed.suggestions ??=
    [];

  parsed.summary ??=
    "";

  return parsed;
}

export async function analyzeResume(
  text: string
): Promise<ResumeAnalysis> {
  const response =
    await getGroq().chat.completions.create(
      {
        model:
          "llama-3.1-8b-instant",

        temperature:
          0,

        messages: [
          {
            role:
              "system",
            content:
              SYSTEM_PROMPT,
          },
          {
            role:
              "user",
            content:
              `Resume text:\n\n${text}`,
          },
        ],
      }
    );

  const raw =
    response.choices[0]
      ?.message
      ?.content;

  if (!raw) {
    throw new Error(
      "Empty response."
    );
  }

  return safeParse(
    raw
  );
}

/**
 * Improve bullet
 */
export async function improveResumeBullet(
  bullet: string
): Promise<string> {
  const response =
    await getGroq().chat.completions.create(
      {
        model:
          "llama-3.1-8b-instant",

        temperature:
          0.3,

        messages: [
          {
            role:
              "system",
            content: `
Improve weak resume bullets.

Rules:
- strong action verb
- ATS friendly
- under 20 words

Return ONLY bullet.
`,
          },
          {
            role:
              "user",
            content:
              `Improve this bullet: "${bullet}"`,
          },
        ],
      }
    );

  return (
    response.choices[0]
      ?.message
      ?.content
      ?.trim() ??
    bullet
  );
}

/**
 * Summary
 */
export async function generateSummary(
  parsed: ParsedResume
): Promise<string> {
  const context = `
Name: ${parsed.name}

Education:
${parsed.education
  .map(
    (e) =>
      `${e.degree} from ${e.college}`
  )
  .join(", ")}

Skills:
${parsed.skills.join(", ")}

Projects:
${parsed.projects
  .map((p) => p.title)
  .join(", ")}
`;

  const response =
    await getGroq().chat.completions.create(
      {
        model:
          "llama-3.1-8b-instant",

        temperature:
          0.3,

        messages: [
          {
            role:
              "system",
            content: `
Write a 2 sentence ATS resume summary.

No labels.
No markdown.
`,
          },
          {
            role:
              "user",
            content:
              context,
          },
        ],
      }
    );

  return (
    response.choices[0]
      ?.message
      ?.content
      ?.trim() ?? ""
  );
}

/**
 * Explain missing keywords
 */
export async function explainMissingKeywords(
  keywords: string[]
): Promise<string> {
  if (
    keywords.length ===
    0
  ) {
    return "No missing keywords detected.";
  }

  const response =
    await getGroq().chat.completions.create(
      {
        model:
          "llama-3.1-8b-instant",

        temperature:
          0.2,

        messages: [
          {
            role:
              "system",
            content:
              "Explain missing resume keywords briefly.",
          },
          {
            role:
              "user",
            content:
              keywords.join(", "),
          },
        ],
      }
    );

  return (
    response.choices[0]
      ?.message
      ?.content
      ?.trim() ?? ""
  );
}

/**
 * Tailor resume for JD
 */
export async function tailorResumeForJD(
  parsed: ParsedResume,
  jd: string
): Promise<string[]> {
  const response =
    await getGroq().chat.completions.create(
      {
        model:
          "llama-3.1-8b-instant",

        temperature:
          0.3,

        messages: [
          {
            role:
              "system",
            content: `
Return JSON array of resume suggestions.
`,
          },
          {
            role:
              "user",
            content: `
Resume:
${JSON.stringify(
  parsed
)}

Job:
${jd}
`,
          },
        ],
      }
    );

  const raw =
    response.choices[0]
      ?.message
      ?.content ??
    "[]";

  try {
    return JSON.parse(
      raw
    );
  } catch {
    return [
      "Tailor your resume to better match the JD.",
    ];
  }
}

/**
 * NEW:
 * AI job description matcher
 */
export async function analyzeJobDescriptionMatch(
  resumeText: string,
  jd: string
): Promise<JDMatchAnalysis> {

  const cleanJD = jd.trim();

  const wordCount =
    cleanJD
      .split(/\s+/)
      .filter(Boolean)
      .length;

  // Prevent nonsense inputs like "army", "developer", etc.
  if (
    cleanJD.length < 10 ||
    wordCount < 2
  ) {
    return {
      matchPercent: 0,
      matched: [],
      missing: [],
      recommendation:
        "Please paste a complete job description (minimum 10 words) for accurate ATS matching.",
    };
  }

  const response =
    await getGroq().chat.completions.create(
      {
        model:
          "llama-3.3-70b-versatile",

        temperature:
          0,

        messages: [
          {
            role:
              "system",

            content: `You are an ATS recruiter comparing a resume against a job description.

Return ONLY valid JSON in this exact format:

{
  "matchPercent": number,
  "matched": string[],
  "missing": string[],
  "recommendation": string
}

Rules:
- Compare ONLY the provided resume and job description.
- matched = skills, technologies, tools and qualifications present in BOTH.
- missing = skills required by the JD but missing from the resume.
- Do NOT invent skills.
- Do NOT output generic words like "experience", "education", "knowledge".
- recommendation must be concise and actionable.
- recommendation maximum 2 sentences.
- JSON only.
- No markdown.
- No explanations.`,
          },

          {
            role:
              "user",

            content: `Resume:
${resumeText}

Job Description:
${cleanJD.slice(0, 3000)}`,
          },
        ],
      }
    );

  const raw =
    response.choices[0]
      ?.message
      ?.content;

  if (!raw) {
    return {
      matchPercent: 0,
      matched: [],
      missing: [],
      recommendation: "Could not analyze.",
    };
  }

  console.log("[JD matcher raw response]", raw);

  try {
    const first =
      raw.indexOf("{");

    const last =
      raw.lastIndexOf("}");

    const parsedJson =
      JSON.parse(
        raw.slice(
          first,
          last + 1
        )
      );

    return {
      matchPercent:
        Math.max(
          0,
          Math.min(
            100,
            Math.round(
              parsedJson.matchPercent ?? 0
            )
          )
        ),

      matched:
        Array.isArray(
          parsedJson.matched
        )
          ? parsedJson.matched
          : [],

      missing:
        Array.isArray(
          parsedJson.missing
        )
          ? parsedJson.missing
          : [],

      recommendation:
        parsedJson.recommendation ??
        "",
    };
  } catch (e) {
    console.error(
      "[JD matcher parse error]",
      e
    );

    return {
      matchPercent: 0,
      matched: [],
      missing: [],
      recommendation: "Could not analyze.",
    };
  }
}