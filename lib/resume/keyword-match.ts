export interface JobMatch {
  matchPercent: number;
  matched: string[];
  missing: string[];
  recommendation: string;
}

const ROLE_KEYWORDS: Record<
  string,
  string[]
> = {
  "data science": [
    "python",
    "sql",
    "excel",
    "pandas",
    "numpy",
    "machine learning",
    "statistics",
    "data analysis",
  ],

  accountant: [
    "accounting",
    "bookkeeping",
    "tax",
    "gst",
    "excel",
    "financial reporting",
    "auditing",
    "tally",
    "budgeting",
  ],

  developer: [
    "javascript",
    "typescript",
    "react",
    "node",
    "api",
    "database",
  ],

  teacher: [
    "classroom management",
    "lesson planning",
    "student engagement",
    "communication",
    "education",
  ],

  management: [
    "leadership",
    "communication",
    "teamwork",
    "project management",
  ],
};

function normalize(
  text: string
) {
  return text
    .toLowerCase()
    .trim();
}

export function matchJobDescription(
  parsedResume: any,
  jdText: string
): JobMatch {
  const jd =
    normalize(jdText);

  const resume =
    normalize(
      JSON.stringify(
        parsedResume
      )
    );

  let keywords:
    | string[] = [];

  for (const [
    role,
    list,
  ] of Object.entries(
    ROLE_KEYWORDS
  )) {
    if (
      jd.includes(
        role
      )
    ) {
      keywords =
        list;
      break;
    }
  }

  if (
    keywords.length ===
    0
  ) {
    keywords =
      jd
        .split(
          /\s+/
        )
        .filter(
          (
            word
          ) =>
            word.length >
            2
        );
  }

  const matched: string[] =
    [];

  const missing: string[] =
    [];

  for (const keyword of keywords) {
    if (
      resume.includes(
        keyword
      )
    ) {
      matched.push(
        keyword
      );
    } else {
      missing.push(
        keyword
      );
    }
  }

  const total =
    matched.length +
    missing.length;

  const matchPercent =
    total === 0
      ? 0
      : Math.round(
          (matched.length /
            total) *
            100
        );

  let recommendation =
    "Strong match.";

  if (
    matchPercent < 40
  ) {
    recommendation =
      `Add these if relevant: ${missing
        .slice(
          0,
          6
        )
        .join(", ")}.`;
  } else if (
    matchPercent <
    70
  ) {
    recommendation =
      "Good partial match. Tailor your resume more.";
  }

  return {
    matchPercent,
    matched,
    missing,
    recommendation,
  };
}