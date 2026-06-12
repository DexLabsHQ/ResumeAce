import { notFound } from "next/navigation";
import Link from "next/link";
import { generateMetadata as genMeta } from "@/lib/seo";
import { createClient } from "@/lib/supabase/server";
import {
  ArrowRight,
  CheckCircle,
  XCircle,
  Search,
  FileText,
  AlertTriangle,
  Tag,
} from "lucide-react";
import type { Metadata } from "next";

interface ATSData {
  title: string;
  subtitle: string;
  whatChecks: { label: string; desc: string }[];
  mistakes: { label: string; desc: string }[];
  keywords: string[];
  studentCopy: string;
}

const ATS_GUIDES: Record<string, ATSData> = {
  fresher: {
    title: "ATS Score Guide for Freshers",
    subtitle:
      "How applicant tracking systems screen fresher resumes in India — and how to pass them every time.",
    whatChecks: [
      {
        label: "Keyword Matching",
        desc: "ATS scans your resume for keywords from the job description.",
      },
      {
        label: "Section Parsing",
        desc: "ATS expects standard sections like Education, Skills and Projects.",
      },
      {
        label: "Date & Format Validation",
        desc: "Use clean date formats like MM/YYYY.",
      },
    ],
    mistakes: [
      {
        label: "Missing job-specific keywords",
        desc: "Tailor every resume to the role.",
      },
      {
        label: "Using tables and columns",
        desc: "Some ATS tools parse badly.",
      },
      {
        label: "Creative formatting",
        desc: "Keep layouts simple and readable.",
      },
    ],
    keywords: [
      "Java",
      "Python",
      "React",
      "SQL",
      "Spring Boot",
      "REST API",
      "Git",
      "BCA",
      "MCA",
      "Internship",
    ],
    studentCopy: `As a fresher in India, ATS systems can filter your resume before a recruiter ever sees it.

ResumeAce AI checks keyword gaps, formatting issues, and helps optimise your resume for companies like TCS, Infosys, and startups.`,
  },

  internship: {
    title: "ATS Score Guide for Internship Resumes",
    subtitle:
      "How to write internship resumes that pass ATS screening.",
    whatChecks: [
      {
        label: "Relevant Coursework",
        desc: "Mention important subjects and skills.",
      },
      {
        label: "Projects",
        desc: "Projects count heavily for internships.",
      },
      {
        label: "Availability",
        desc: "Mention expected graduation and availability.",
      },
    ],
    mistakes: [
      {
        label: "Vague projects",
        desc: "Use technologies and results.",
      },
      {
        label: "Ignoring JD keywords",
        desc: "Tailor every application.",
      },
    ],
    keywords: [
      "Internship",
      "React",
      "GitHub",
      "Java",
      "Python",
      "HTML",
      "CSS",
      "SQL",
    ],
    studentCopy: `Internship ATS filters are competitive.

ResumeAce helps students align coursework, projects and skills with internship job descriptions.`,
  },

  experienced: {
    title: "ATS Score Guide for Experienced Professionals",
    subtitle:
      "Advanced ATS optimisation strategies for experienced candidates.",
    whatChecks: [
      {
        label: "Experience matching",
        desc: "Clear timelines matter.",
      },
      {
        label: "Tech stack",
        desc: "Mention exact tools and frameworks.",
      },
      {
        label: "Leadership keywords",
        desc: "Senior roles need measurable impact.",
      },
    ],
    mistakes: [
      {
        label: "Keyword stuffing",
        desc: "Keep it natural.",
      },
      {
        label: "Over-designed resumes",
        desc: "Simple layouts work better.",
      },
    ],
    keywords: [
      "AWS",
      "Docker",
      "Kubernetes",
      "React",
      "Node.js",
      "System Design",
    ],
    studentCopy: `Experienced professionals benefit from deeper ATS alignment and stronger quantified achievements.

ResumeAce highlights missing technical and leadership keywords.`,
  },
};

const VALID_TYPES = Object.keys(ATS_GUIDES);

export async function generateStaticParams() {
  return VALID_TYPES.map((resumeType) => ({
    resumeType,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { resumeType: string };
}): Promise<Metadata> {
  const data = ATS_GUIDES[params.resumeType];

  if (!data) return {};

  return genMeta({
    title: data.title,
    description: data.subtitle,
    path: `/ats-score/${params.resumeType}`,
  });
}

export default async function ATSScorePage({
  params,
}: {
  params: { resumeType: string };
}) {
  const data = ATS_GUIDES[params.resumeType];

  if (!data) notFound();

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const ctaHref = user ? "/dashboard" : "/login";

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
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

      <main className="max-w-3xl mx-auto px-6 py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-400 mb-8">
          <Link href="/" className="hover:text-indigo-600 transition">
            Home
          </Link>

          <span>/</span>

          <Link
            href="/blog"
            className="hover:text-indigo-600 transition"
          >
            Resources
          </Link>

          <span>/</span>

          <span className="text-slate-600">{data.title}</span>
        </nav>

        {/* Hero */}
        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500 mb-3 block">
          ATS Optimisation
        </span>

        <h1 className="text-3xl font-extrabold text-slate-900 mb-3">
          {data.title}
        </h1>

        <p className="text-slate-500 text-lg mb-10">
          {data.subtitle}
        </p>

        {/* Student Copy */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-10">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5 text-indigo-600" />

            <h2 className="font-bold text-slate-900">
              For Indian Students & Job Seekers
            </h2>
          </div>

          <div className="text-slate-600 whitespace-pre-line leading-relaxed">
            {data.studentCopy}
          </div>
        </div>

        {/* ATS checks */}
        <section className="mb-10">
          <h2 className="font-bold text-lg mb-5">
            What ATS Checks
          </h2>

          <div className="space-y-4">
            {data.whatChecks.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border p-6"
              >
                <div className="flex gap-3">
                  <CheckCircle className="w-4 h-4 text-emerald-500 mt-1" />

                  <div>
                    <h3 className="font-bold mb-1">
                      {item.label}
                    </h3>

                    <p className="text-slate-600 text-sm">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* mistakes */}
        <section className="mb-10">
          <h2 className="font-bold text-lg mb-5">
            Common Mistakes
          </h2>

          <div className="space-y-4">
            {data.mistakes.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border p-6"
              >
                <div className="flex gap-3">
                  <XCircle className="w-4 h-4 text-red-500 mt-1" />

                  <div>
                    <h3 className="font-bold mb-1">
                      {item.label}
                    </h3>

                    <p className="text-slate-600 text-sm">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* keywords */}
        <section className="mb-10">
          <h2 className="font-bold text-lg mb-5">
            Essential Keywords
          </h2>

          <div className="bg-white rounded-2xl border p-6 flex flex-wrap gap-2">
            {data.keywords.map((kw) => (
              <span
                key={kw}
                className="text-xs bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full"
              >
                {kw}
              </span>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-8 text-center">
          <h3 className="text-xl font-extrabold text-white mb-2">
            Check your ATS score now
          </h3>

          <p className="text-indigo-100 mb-5">
            Upload your resume and get instant feedback.
          </p>

          <Link
            href={ctaHref}
            className="inline-flex items-center gap-2 bg-white text-indigo-700 font-bold px-5 py-2.5 rounded-xl hover:bg-indigo-50 transition"
          >
            Try Free ATS Check
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>
    </div>
  );
}