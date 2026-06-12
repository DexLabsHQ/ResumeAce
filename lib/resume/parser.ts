/**
 * lib/resume/parser.ts
 * Better parsing for Indian student / fresher resumes.
 */

export interface ParsedResume {
  name: string;
  email: string;
  phone: string;
  education: {
    degree: string;
    college: string;
    year: string;
  }[];
  skills: string[];
  projects: {
    title: string;
    description: string;
    tech: string[];
  }[];
  experience: {
    role: string;
    company: string;
    duration: string;
    points: string[];
  }[];
  certifications: string[];
}

function match(
  text: string,
  pattern: RegExp
): string {
  return text.match(pattern)?.[1]?.trim() ?? "";
}

function extractSection(
  text: string,
  ...headers: string[]
): string {
  const pattern = new RegExp(
    `(?:${headers.join(
      "|"
    )})[:\\s]*\\n([\\s\\S]*?)(?=\\n[A-Z][A-Z\\s]{2,}|$)`,
    "i"
  );

  return (
    text.match(pattern)?.[1]?.trim() ??
    ""
  );
}

function bulletLines(
  block: string
): string[] {
  return block
    .split("\n")
    .map((line) =>
      line
        .replace(
          /^[\-\*\•\►▪]/,
          ""
        )
        .trim()
    )
    .filter(Boolean);
}

function parseSkills(
  block: string
): string[] {
  if (!block) {
    return [];
  }

  return Array.from(
    new Set(
      block
        .replace(/\n/g, ",")
        .split(/[,|/]/)
        .map((skill) =>
          skill.trim()
        )
        .filter(
          (skill) =>
            skill.length > 1
        )
    )
  );
}

function parseEducation(
  block: string
): {
  degree: string;
  college: string;
  year: string;
}[] {
  if (!block) {
    return [];
  }

  const lines =
    bulletLines(block);

  return lines.map((line) => {
    const year =
      line.match(
        /\b(20\d{2})\b/
      )?.[1] ?? "";

    return {
      degree: line,
      college: "",
      year,
    };
  });
}

function parseProjects(
  block: string
): {
  title: string;
  description: string;
  tech: string[];
}[] {
  if (!block) {
    return [];
  }

  const lines =
    bulletLines(block);

  return lines
    .slice(0, 5)
    .map((line) => ({
      title: line,
      description: line,
      tech: [],
    }));
}

function parseExperience(
  block: string
): {
  role: string;
  company: string;
  duration: string;
  points: string[];
}[] {
  if (!block) {
    return [];
  }

  const lines =
    bulletLines(block);

  return lines
    .slice(0, 5)
    .map((line) => ({
      role: line,
      company: "",
      duration: "",
      points: [],
    }));
}

export function parseResume(
  text: string
): ParsedResume {
  const normalized =
    text.replace(
      /\r\n/g,
      "\n"
    );

  const name = match(
    normalized,
    /^([A-Z][a-z]+(?: [A-Z][a-z]+){1,3})/m
  );

  const email = match(
    normalized,
    /([a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,})/
  );

  const phone = match(
    normalized,
    /([6-9]\d{9})/
  );

  const skillsBlock =
    extractSection(
      normalized,
      "Skills",
      "Technical Skills",
      "Core Skills",
      "Key Skills",
      "Technologies"
    );

  const educationBlock =
    extractSection(
      normalized,
      "Education",
      "Academic Qualifications",
      "Academics",
      "Qualification"
    );

  const projectsBlock =
    extractSection(
      normalized,
      "Projects",
      "Academic Projects",
      "Projects & Training",
      "Personal Projects"
    );

  const experienceBlock =
    extractSection(
      normalized,
      "Experience",
      "Internship",
      "Internships",
      "Work Experience"
    );

  const certBlock =
    extractSection(
      normalized,
      "Certifications",
      "Certificates",
      "Courses"
    );

  return {
    name,
    email,
    phone,

    education:
      parseEducation(
        educationBlock
      ),

    skills:
      parseSkills(
        skillsBlock
      ),

    projects:
      parseProjects(
        projectsBlock
      ),

    experience:
      parseExperience(
        experienceBlock
      ),

    certifications:
      bulletLines(
        certBlock
      ).slice(0, 8),
  };
}