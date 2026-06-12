"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import AuthCTAButton from "./AuthCTAButton";

/**
 * CTA Section
 * Full-width indigo gradient banner with a strong call to action.
 */
export default function CTA() {
  return (
    <section
      className="py-20 md:py-28 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #4f46e5 0%, #4338ca 50%, #1d4ed8 100%)" }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute -top-20 -right-20 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "rgba(255,255,255,0.06)", filter: "blur(60px)" }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "rgba(255,255,255,0.06)", filter: "blur(60px)" }}
        aria-hidden="true"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          {/* Icon */}
          <div
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-6"
            style={{ background: "rgba(255,255,255,0.15)" }}
          >
            <Sparkles className="w-6 h-6 text-white" aria-hidden="true" />
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-5 leading-tight">
            Get interview ready in minutes
          </h2>

          {/* Sub-copy */}
          <p className="text-lg mb-8 max-w-xl mx-auto leading-relaxed" style={{ color: "#c7d2fe" }}>
            Join thousands of Indian students and freshers who are landing
            interviews faster with ResumeAce AI.
          </p>

          {/* CTA button */}
          <motion.div
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.15 }}
        >
          <AuthCTAButton
            className="inline-flex items-center gap-2 bg-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
          >
            <span style={{ color: "#4338ca" }}>
              Start Free
            </span>
            <ArrowRight
              className="w-4 h-4"
              aria-hidden="true"
              style={{ color: "#4338ca" }}
            />
          </AuthCTAButton>
        </motion.div>

          {/* Reassurance */}
          <p className="mt-4 text-sm" style={{ color: "#a5b4fc" }}>
            No credit card required — 3 free checks/day
          </p>
        </motion.div>
      </div>
    </section>
  );
}