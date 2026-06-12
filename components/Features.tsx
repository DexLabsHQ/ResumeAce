"use client";

import { motion } from "framer-motion";
import {
  BarChart2,
  Search,
  PenLine,
  MessageSquare,
  Linkedin,
  FileText,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/** Shape of a single feature card */
interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;        // Tailwind bg color for icon wrapper
  iconColor: string;    // Tailwind text color for icon
}

const FEATURES: Feature[] = [
  {
    icon: BarChart2,
    title: "ATS Score Analysis",
    description:
      "Get an instant ATS compatibility score for your resume against any job description. Know exactly where you stand before applying.",
    color: "bg-indigo-50",
    iconColor: "text-indigo-600",
  },
  {
    icon: Search,
    title: "Missing Keywords Detection",
    description:
      "Automatically identify critical keywords missing from your resume that recruiters and ATS systems look for.",
    color: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    icon: PenLine,
    title: "Resume Bullet Improvement",
    description:
      "Transform weak bullet points into impactful, quantified achievements using AI-powered suggestions tailored for Indian job market.",
    color: "bg-violet-50",
    iconColor: "text-violet-600",
  },
  {
    icon: MessageSquare,
    title: "Interview Questions",
    description:
      "Receive likely interview questions based on your resume and the job description, complete with tips on how to answer them.",
    color: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    icon: Linkedin,
    title: "LinkedIn Summary",
    description:
      "Generate a compelling LinkedIn About section that attracts recruiters and highlights your strengths in your target domain.",
    color: "bg-sky-50",
    iconColor: "text-sky-600",
  },
  {
    icon: FileText,
    title: "Cover Letter Generator",
    description:
      "Create a personalized, professional cover letter for any job in seconds — customised to the role and company.",
    color: "bg-rose-50",
    iconColor: "text-rose-600",
  },
];

/** Stagger animation for cards */
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" },
  }),
};

/**
 * Features Section
 * 6 cards in a responsive grid (1 → 2 → 3 columns)
 */
export default function Features() {
  return (
    <section id="features" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500 mb-3 block">
            Everything you need
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            Powerful features for job seekers
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto text-lg">
            From ATS optimisation to mock interviews — all the tools a fresher or
            student needs to land their first job.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-default"
              >
                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center w-11 h-11 rounded-xl ${feature.color} mb-4 group-hover:scale-110 transition-transform duration-200`}
                >
                  <Icon className={`w-5 h-5 ${feature.iconColor}`} aria-hidden="true" />
                </div>

                {/* Text */}
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
