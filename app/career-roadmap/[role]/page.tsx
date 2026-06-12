import { notFound } from "next/navigation";
import Link from "next/link";
import { generateMetadata as genMeta } from "@/lib/seo";
import { ArrowRight, CheckCircle } from "lucide-react";
import type { Metadata } from "next";
import AuthCTAButton from "@/components/AuthCTAButton";

interface RoadmapData {
  title: string;
  overview: string;
  skills: string[];
  steps: { step: string; description: string }[];
  salaryNote: string;
}

const ROADMAPS: Record<string, RoadmapData> = {
  "software-engineer": {
    title: "Software Engineer Career Roadmap",
    overview: "A practical step-by-step guide for Indian freshers to become a software engineer — from learning to first job.",
    skills: ["DSA", "Java or Python", "Spring Boot / Django", "REST APIs", "SQL", "Git", "System Design basics"],
    steps: [
      { step: "Learn One Language Well", description: "Pick Java or Python. Learn OOP, collections, file handling, and exception handling. Spend 2-3 months on this before moving on." },
      { step: "Master Data Structures & Algorithms", description: "Essential for Indian product companies. Learn arrays, strings, linked lists, trees, graphs, and DP. Practice 150-200 problems on LeetCode." },
      { step: "Build a Backend Framework", description: "Learn Spring Boot (Java) or Django/FastAPI (Python). Build a REST API project — a task manager or blog API is sufficient to demonstrate skill." },
      { step: "Learn SQL and Databases", description: "Learn MySQL or PostgreSQL. Practice SELECT, JOINs, GROUP BY, indexes, and stored procedures. Add a database to at least one of your projects." },
      { step: "Build 2-3 Projects and Host on GitHub", description: "Projects are your portfolio. Build something useful, write a clear README, and host on GitHub. Recruiters will check your GitHub." },
      { step: "Apply and Prepare for Interviews", description: "Apply to service companies via campus drives. Apply to startups via LinkedIn. Prepare for technical rounds with DSA and system design basics." },
    ],
    salaryNote: "Entry-level software engineer salaries in India range from ₹3.5 LPA to ₹12 LPA depending on company type, location, and skills. Product companies pay significantly more than service companies.",
  },
  "data-analyst": {
    title: "Data Analyst Career Roadmap",
    overview: "Step-by-step roadmap to become a data analyst in India — skills, tools, projects, and job search strategy.",
    skills: ["Excel", "SQL", "Python (Pandas, NumPy)", "Power BI or Tableau", "Statistics basics", "Data Cleaning"],
    steps: [
      { step: "Learn Excel Thoroughly", description: "Master VLOOKUP, pivot tables, charts, conditional formatting, and basic macros. Excel is used in almost every analytics job in India." },
      { step: "Learn SQL", description: "Learn SELECT, WHERE, JOINs, GROUP BY, subqueries, and window functions. Practice on HackerRank SQL or Mode Analytics. SQL is non-negotiable for data roles." },
      { step: "Learn Python for Data", description: "Focus on Pandas for data manipulation, NumPy for numerical operations, and Matplotlib/Seaborn for visualisation. Skip machine learning for now." },
      { step: "Learn a BI Tool", description: "Pick Power BI (more common in India) or Tableau. Build 2-3 dashboards using real datasets. This is what most companies will ask you to demonstrate." },
      { step: "Build a Portfolio on Kaggle and GitHub", description: "Complete 2-3 analysis projects using real data. Write clear explanations. A Kaggle notebook with good visualisations is worth more than a certificate." },
      { step: "Apply to Analyst Roles", description: "Apply to Junior Data Analyst, Business Analyst Trainee, and MIS Executive roles. Use keywords: SQL, Excel, Python, Power BI, data visualization, reporting, dashboards." },
    ],
    salaryNote: "Data analyst salaries for freshers in India range from ₹3 LPA to ₹8 LPA. Fintech and ecommerce companies offer higher packages. SQL and Power BI proficiency significantly increases starting salary.",
  },
  "ml-engineer": {
    title: "ML Engineer Career Roadmap",
    overview: "Roadmap to become a machine learning engineer in India — what to learn, what to build, and how to get hired.",
    skills: ["Python", "NumPy / Pandas", "Scikit-learn", "TensorFlow or PyTorch", "SQL", "Statistics", "Git", "MLOps basics"],
    steps: [
      { step: "Strong Python Foundation", description: "You must be comfortable with Python before starting ML. Learn OOP, file handling, list comprehensions, and decorators. ML libraries build on Python fundamentals." },
      { step: "Learn Mathematics for ML", description: "Linear algebra (matrices, vectors), calculus (gradients), statistics (distributions, hypothesis testing), and probability. You do not need a PhD level — Khan Academy level is sufficient to start." },
      { step: "Learn Core ML with Scikit-learn", description: "Start with supervised learning: linear regression, logistic regression, decision trees, random forests. Then unsupervised: k-means, PCA. Use Scikit-learn for everything at this stage." },
      { step: "Learn Deep Learning", description: "Pick TensorFlow or PyTorch. Build image classifiers and NLP models. Work through fast.ai or Andrew Ng's deep learning course. Build at least one end-to-end project." },
      { step: "Build ML Projects with Real Impact", description: "Deploy a model as an API using FastAPI or Flask. Projects: sentiment analyser, image classifier, recommendation system. Host on Hugging Face Spaces or Streamlit Cloud." },
      { step: "Learn MLOps Basics", description: "Learn Git, Docker basics, model versioning with MLflow, and CI/CD concepts. Companies hiring ML engineers want candidates who can take models to production, not just train them." },
    ],
    salaryNote: "ML engineer salaries for freshers in India range from ₹5 LPA to ₹15 LPA. Candidates with strong GitHub portfolios and deployed projects command significantly higher offers.",
  },
};

const VALID_ROLES = Object.keys(ROADMAPS);

export async function generateStaticParams() {
  return VALID_ROLES.map((role) => ({ role }));
}

export async function generateMetadata({
  params,
}: {
  params: { role: string };
}): Promise<Metadata> {
  const data = ROADMAPS[params.role];
  if (!data) return {};
  return genMeta({
    title: data.title,
    description: data.overview,
    path: `/career-roadmap/${params.role}`,
  });
}

export default function CareerRoadmapPage({ params }: { params: { role: string } }) {
  const data = ROADMAPS[params.role];
  if (!data) notFound();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-lg text-indigo-600">⚡ ResumeAce AI</Link>
          <AuthCTAButton className="text-sm font-semibold bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
          Check My Resume Free
          </AuthCTAButton>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <nav className="flex items-center gap-2 text-sm text-slate-400 mb-8">
          <Link href="/" className="hover:text-indigo-600 transition">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-indigo-600 transition">Resources</Link>
          <span>/</span>
          <span className="text-slate-600">{data.title}</span>
        </nav>

        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500 mb-3 block">Career Roadmap</span>
        <h1 className="text-3xl font-extrabold text-slate-900 mb-3">{data.title}</h1>
        <p className="text-slate-500 text-lg mb-10">{data.overview}</p>

        {/* Skills */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-8">
          <h2 className="font-bold text-slate-900 mb-4">Core Skills Required</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill) => (
              <span key={skill} className="flex items-center gap-1.5 text-sm bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full font-medium">
                <CheckCircle className="w-3.5 h-3.5" />{skill}
              </span>
            ))}
          </div>
        </div>

        {/* Steps */}
        <div className="mb-8">
          <h2 className="font-bold text-slate-900 mb-4">Step-by-Step Roadmap</h2>
          <div className="space-y-4">
            {data.steps.map((item, i) => (
              <div key={i} className="flex gap-4 bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">{item.step}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Salary */}
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 mb-10">
          <h2 className="font-bold text-emerald-800 mb-1 text-sm">Salary Expectation</h2>
          <p className="text-emerald-700 text-sm leading-relaxed">{data.salaryNote}</p>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-8 text-center">
          <h3 className="text-xl font-extrabold text-white mb-2">Is your resume ready for this role?</h3>
          <p className="text-indigo-100 text-sm mb-5">Check your ATS score and see exactly what keywords are missing.</p>
          <AuthCTAButton className="inline-flex items-center gap-2 bg-white text-indigo-700 font-bold px-6 py-3 rounded-xl hover:bg-indigo-50 transition">
            Check My Resume
          <ArrowRight className="w-4 h-4" />
</AuthCTAButton>
        </div>
      </main>
    </div>
  );
}
