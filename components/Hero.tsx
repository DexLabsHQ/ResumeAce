"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: "easeOut" },
  }),
};

function ATSMockCard() {
  const keywords = ["React", "Node.js", "REST API", "Agile", "SQL"];
  const missing  = ["TypeScript", "Docker"];

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
      className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 w-full max-w-sm"
    >
      <div className="flex items-center gap-4 mb-5">
        <div className="relative w-16 h-16 flex-shrink-0">
          <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
            <circle cx="32" cy="32" r="27" fill="none" stroke="#e2e8f0" strokeWidth="6" />
            <circle cx="32" cy="32" r="27" fill="none" stroke="#6366f1" strokeWidth="6"
              strokeDasharray="169.6" strokeDashoffset="42.4" strokeLinecap="round" />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-indigo-600">
            75
          </span>
        </div>
        <div>
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">ATS Score</p>
          <p className="text-lg font-bold text-slate-800">Good Match</p>
          <p className="text-xs text-slate-500">3 improvements suggested</p>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Matched Keywords</p>
        <div className="flex flex-wrap gap-1.5">
          {keywords.map((kw) => (
            <span key={kw} className="flex items-center gap-1 text-xs bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-medium">
              <CheckCircle className="w-3 h-3" aria-hidden="true" />
              {kw}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Missing Keywords</p>
        <div className="flex flex-wrap gap-1.5">
          {missing.map((kw) => (
            <span key={kw} className="text-xs bg-red-50 text-red-600 px-2 py-0.5 rounded-full font-medium">
              + {kw}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 bg-indigo-50 rounded-xl p-3">
        <TrendingUp className="w-4 h-4 text-indigo-500 flex-shrink-0" aria-hidden="true" />
        <p className="text-xs text-indigo-700 font-medium">
          Add TypeScript experience to boost score to 88+
        </p>
      </div>
    </motion.div>
  );
}

/** Smooth scroll helper */
const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

export default function Hero() {
  const [ctaHref, setCtaHref] = useState("/login");

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        setCtaHref("/dashboard");
      }
    });
  }, []);

  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-br from-indigo-100/60 via-blue-50/40 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* ── Left: Text content ── */}
          <div>
            <motion.span
              variants={fadeUp} initial="hidden" animate="visible" custom={0}
              className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6"
            >
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" />
              AI-Powered Resume Analysis
            </motion.span>

            <motion.h1
              variants={fadeUp} initial="hidden" animate="visible" custom={0.1}
              className="text-4xl sm:text-5xl lg:text-5xl font-extrabold text-slate-900 leading-tight mb-5"
            >
              AI Resume Checker{" "}
              <span className="text-gradient">for Indian Students</span>{" "}
              &amp; Freshers
            </motion.h1>

            <motion.p
              variants={fadeUp} initial="hidden" animate="visible" custom={0.2}
              className="text-lg text-slate-600 mb-8 max-w-xl leading-relaxed"
            >
              Upload your resume, paste a job description, and instantly improve
              your ATS score, keywords, and interview readiness.
            </motion.p>

            {/* ── Buttons ── */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={0.3}
              className="flex flex-col sm:flex-row gap-3"
            >
              {/* Try Free → /login */}
              <a
                href={ctaHref}
                className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 shadow-md shadow-indigo-200 hover:shadow-lg hover:shadow-indigo-200"
              >
                Try Free
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              {/* View Pricing → smooth scroll */}
              <a
                href="#pricing"
                onClick={(e) => scrollTo(e, "pricing")}
                className="inline-flex items-center justify-center gap-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-6 py-3 rounded-xl transition-all duration-200"
              >
                View Pricing
              </a>
            </motion.div>

            <motion.p
              variants={fadeUp} initial="hidden" animate="visible" custom={0.4}
              className="mt-6 text-sm text-slate-500"
            >
              ✓ No credit card required &nbsp;·&nbsp; ✓ 3 free checks/day
            </motion.p>
          </div>

          {/* ── Right: ATS mock card ── */}
          <div className="flex justify-center lg:justify-end">
            <ATSMockCard />
          </div>

        </div>
      </div>
    </section>
  );
}
