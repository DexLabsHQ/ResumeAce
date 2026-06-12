import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { generateMetadata as genMeta } from "@/lib/seo";
import { ArrowRight, CheckCircle } from "lucide-react";
import type { Metadata } from "next";

interface CourseData {
  title: string;
  degree: string;
  description: string;
  skills: string[];
  sections: { heading: string; body: string }[];
}

const COURSES: Record<string, CourseData> = {
  bca: {
    title: "BCA Resume Template",
    degree: "Bachelor of Computer Applications",
    description:
      "ATS-optimised resume structure for BCA freshers applying to software and IT roles in India.",
    skills: [
      "C / C++",
      "Java",
      "Python",
      "HTML / CSS",
      "JavaScript",
      "MySQL",
      "DBMS",
      "Data Structures",
    ],
    sections: [
      {
        heading: "What to Include",
        body:
          "Focus on technical skills, projects, internships, certifications and relevant coursework.",
      },
      {
        heading: "Projects",
        body:
          "Include 2–3 practical projects and mention the tech stack clearly.",
      },
      {
        heading: "ATS Tips",
        body:
          "Match keywords from job descriptions in your skills and projects.",
      },
    ],
  },

  mca: {
    title: "MCA Resume Template",
    degree: "Master of Computer Applications",
    description:
      "Complete resume guide for MCA graduates targeting developer roles in India.",
    skills: [
      "Java",
      "Spring Boot",
      "REST API",
      "SQL",
      "React",
      "Git",
      "Python",
    ],
    sections: [
      {
        heading: "Focus on Technical Depth",
        body:
          "Highlight stronger projects and practical backend/frontend experience.",
      },
      {
        heading: "Target Roles",
        body:
          "Backend Developer, Full Stack Developer and Software Engineer roles.",
      },
      {
        heading: "ATS Keywords",
        body:
          "Mention Java, APIs, databases and frameworks directly.",
      },
    ],
  },

  btech: {
    title: "BTech Resume Guide",
    degree: "Bachelor of Technology",
    description:
      "Resume guide for BTech students targeting software and product companies.",
    skills: [
      "C++",
      "Java",
      "Python",
      "DSA",
      "DBMS",
      "OS",
      "Git",
    ],
    sections: [
      {
        heading: "Recruiter Focus",
        body:
          "Problem solving + technical fundamentals + project work.",
      },
      {
        heading: "DSA",
        body:
          "Mention coding platforms and solved questions.",
      },
      {
        heading: "Internships",
        body:
          "Use measurable outcomes and action verbs.",
      },
    ],
  },

  bba: {
    title: "BBA Resume Template",
    degree: "Bachelor of Business Administration",
    description:
      "Resume guide for BBA freshers applying for business and management roles.",
    skills: [
      "Excel",
      "Communication",
      "Presentation",
      "Research",
      "Leadership",
      "CRM",
    ],
    sections: [
      {
        heading: "What to Highlight",
        body:
          "Internships, presentations, leadership and relevant coursework.",
      },
      {
        heading: "Business Skills",
        body:
          "Balance hard skills with communication and team skills.",
      },
      {
        heading: "ATS Tips",
        body:
          "Use role-specific keywords from job descriptions.",
      },
    ],
  },
};

const VALID_COURSES = Object.keys(COURSES);

export async function generateStaticParams() {
  return VALID_COURSES.map((course) => ({ course }));
}

export async function generateMetadata({
  params,
}: {
  params: { course: string };
}): Promise<Metadata> {
  const data = COURSES[params.course];

  if (!data) return {};

  return genMeta({
    title: data.title,
    description: data.description,
    path: `/resume-template/${params.course}`,
  });
}

export default async function ResumeTemplatePage({
  params,
}: {
  params: { course: string };
}) {
  const data = COURSES[params.course];

  if (!data) notFound();

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const ctaHref = user ? "/dashboard" : "/login";

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="font-bold text-lg text-indigo-600"
          >
            ⚡ ResumeAce AI
          </Link>

          <Link
            href={ctaHref}
            className="text-sm font-semibold bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Check My Resume Free
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <p className="text-sm text-slate-500 mb-4">
          Home / Resources / {data.title}
        </p>

        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          {data.title}
        </h1>

        <p className="text-lg text-slate-600 mb-10">
          {data.description}
        </p>

        <div className="bg-white border border-slate-200 rounded-2xl p-8 mb-10">
          <h2 className="text-xl font-bold mb-4">
            Key skills recruiters look for
          </h2>

          <div className="grid md:grid-cols-2 gap-3">
            {data.skills.map((skill) => (
              <div
                key={skill}
                className="flex items-center gap-2 text-slate-700"
              >
                <CheckCircle className="w-4 h-4 text-indigo-600" />
                {skill}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8 mb-12">
          {data.sections.map((section) => (
            <section
              key={section.heading}
              className="bg-white border border-slate-200 rounded-2xl p-8"
            >
              <h3 className="text-xl font-bold mb-3">
                {section.heading}
              </h3>

              <p className="text-slate-600 leading-8">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-2">
            Get your ATS score instantly
          </h3>

          <p className="text-indigo-100 mb-6">
            Upload your {data.degree} resume and see exactly what
            to improve.
          </p>

          <Link
            href={ctaHref}
            className="inline-flex items-center gap-2 bg-white text-indigo-700 font-bold px-6 py-3 rounded-xl hover:bg-indigo-50 transition"
          >
            Try Free
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>
    </div>
  );
}