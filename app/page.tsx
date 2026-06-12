import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { generateMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, BookOpen, Map, FileText, MessageSquare, Search } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = generateMetadata({
  title: "AI Resume Checker for Indian Students & Freshers",
  description: "Upload your resume and instantly get ATS score, missing keywords, and improvement suggestions. Built for BCA, MCA, BTech, and all Indian freshers.",
  path: "",
});

const FEATURED_CARDS = [
  { href: "/resume-template/bca",  icon: FileText, label: "BCA Resume Template",         desc: "ATS-ready structure for BCA freshers" },
  { href: "/resume-template/mca",  icon: FileText, label: "MCA Resume Template",         desc: "For MCA graduates targeting developer roles" },
  { href: "/resume-template/btech",icon: FileText, label: "BTech Resume Guide",          desc: "What product and service companies look for" },
  { href: "/career-roadmap/software-engineer", icon: Map, label: "Software Engineer Roadmap", desc: "Step-by-step from college to first job" },
  { href: "/career-roadmap/data-analyst",      icon: Map, label: "Data Analyst Roadmap",      desc: "SQL, Python, Power BI — what to learn" },
  { href: "/blog",                 icon: BookOpen, label: "Career Blog",                  desc: "Resume tips and job search guides" },
  { href: "/interview-questions/software-engineer", icon: MessageSquare, label: "SWE Interview Questions", desc: "Technical + HR questions with answers" },
  { href: "/ats-score/fresher",    icon: Search, label: "ATS Score Guide",              desc: "How to pass ATS screening as a fresher" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <Hero />
      <Features />

      {/* Featured Resources */}
      <section className="py-20 bg-white" id="resources">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500 mb-3 block">Free Resources</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mb-3">Resume Templates, Roadmaps & Interview Prep</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Practical guides built for Indian students — BCA, MCA, BTech, BBA, and more.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURED_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link key={card.href} href={card.href}
                  className="group bg-slate-50 rounded-2xl border border-slate-100 p-5 hover:bg-white hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col gap-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm mb-0.5">{card.label}</h3>
                    <p className="text-xs text-slate-500">{card.desc}</p>
                  </div>
                  <span className="text-xs text-indigo-600 font-semibold flex items-center gap-1 mt-auto">
                    Read guide <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEO text */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-4">
            India&apos;s AI Resume Checker for Students and Freshers
          </h2>
          <div className="text-slate-600 text-sm leading-relaxed space-y-3">
            <p>
              ResumeAce AI helps Indian students and freshers from BCA, MCA, BTech, BBA, MBA, BCom, and other streams
              build ATS-optimised resumes that pass automated screening systems used by Indian recruiters.
            </p>
            <p>
              Our AI analyses your resume, identifies missing keywords, and suggests improvements in plain language —
              so you get more interview calls from companies like TCS, Infosys, Wipro, and top startups.
            </p>
            <p>
              Explore our free{" "}
              <Link href="/resume-template/bca" className="text-indigo-600 hover:underline">BCA resume template</Link>,{" "}
              <Link href="/resume-template/mca" className="text-indigo-600 hover:underline">MCA resume guide</Link>,{" "}
              <Link href="/career-roadmap/software-engineer" className="text-indigo-600 hover:underline">software engineer roadmap</Link>,{" "}
              <Link href="/interview-questions/software-engineer" className="text-indigo-600 hover:underline">interview questions</Link>,{" "}
              <Link href="/ats-score/fresher" className="text-indigo-600 hover:underline">ATS score guide</Link>, and{" "}
              <Link href="/blog" className="text-indigo-600 hover:underline">career blog</Link>.
            </p>
          </div>
        </div>
      </section>

      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}