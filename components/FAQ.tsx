"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

/** Shape of a single FAQ item */
interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: "What is ATS and why does it matter?",
    answer:
      "ATS stands for Applicant Tracking System. It is software used by companies to automatically filter resumes before a human ever reads them. If your resume is not optimised for ATS, it can get rejected automatically — even if you are highly qualified. ResumeAce AI helps you beat the ATS filter.",
  },
  {
    question: "Can I upload my resume as a PDF?",
    answer:
      "Yes! ResumeAce AI accepts PDF resumes. Simply upload your resume PDF and optionally paste the job description to get a detailed ATS analysis, keyword gap report, and improvement suggestions.",
  },
  {
    question: "Is this useful for freshers with no experience?",
    answer:
      "Absolutely. ResumeAce AI is specifically designed keeping Indian freshers in mind. Whether you are a BCA, MCA, B.Tech, or any other graduate, the AI helps you highlight your projects, internships, and skills in a way that resonates with Indian recruiters.",
  },
  {
    question: "Do you support Indian resume formats?",
    answer:
      "Yes. Our AI is trained and optimised for Indian job market expectations. It understands common Indian resume conventions and gives suggestions relevant to Indian recruiters and companies.",
  },
  {
    question: "How many free resume checks do I get?",
    answer:
      "You get 3 free resume checks per day on the Free plan — no credit card required. If you need unlimited checks along with premium features like cover letters and LinkedIn summaries, you can upgrade to Premium at ₹149/month.",
  },
];

/** Single accordion item */
function AccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-slate-100 last:border-0">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full py-5 text-left gap-4"
        aria-expanded={isOpen}
      >
        <span className="text-base font-semibold text-slate-800">
          {item.question}
        </span>
        <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
          {isOpen ? (
            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </span>
      </button>

      {/* Answer with animated height */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm leading-relaxed text-slate-600">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * FAQ Section
 * Accordion UI — only one item open at a time.
 */
export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500 mb-3 block">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            Frequently asked questions
          </h2>
          <p className="text-slate-600 text-lg">
            Got questions? We have got answers.
          </p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl border border-slate-100 shadow-sm px-6"
        >
          {FAQ_ITEMS.map((item, i) => (
            <AccordionItem
              key={item.question}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => handleToggle(i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
