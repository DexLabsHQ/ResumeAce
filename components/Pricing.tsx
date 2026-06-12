"use client";

import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";
import AuthCTAButton from "./AuthCTAButton";

/** Shape of a pricing plan */
interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;  // Premium card is highlighted
  badge?: string;
}

const PLANS: PricingPlan[] = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    description: "Perfect to get started and try the product.",
    features: [
      "3 resume checks per day",
      "ATS score analysis",
      "Keyword gap analysis",
      "Basic resume feedback",
    ],
    cta: "Get Started Free",
    highlighted: false,
  },
  {
    name: "Premium",
    price: "₹99",
    period: "per month",
    description: "For serious job seekers who want every advantage.",
    features: [
      "Unlimited resume checks",
      "LinkedIn summary writer",
      "Interview question prep",
      "Resume bullet improvements",
      "Priority support",
    ],
    cta: "Upgrade to Premium",
    highlighted: true,
    badge: "Most Popular",
  },

  {
    name: "Lifetime",
    price: "₹1499",
    period: "one-time",
    description: "Pay once, use forever.",
    features: [
      "Everything in Premium",
      "All future updates included",
      "Lifetime access",
      "Best value for placement season",
    ],
    cta: "Get Lifetime Access",
    highlighted: true,
    badge: "Best Value",
  },
];

/**
 * Pricing Section
 * Two cards side by side (stacked on mobile).
 * Premium card is visually highlighted.
 */
export default function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500 mb-3 block">
            Simple pricing
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            Start free. Upgrade anytime.
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto text-lg">
            No hidden fees. Cancel anytime. Built for students in India.
          </p>
        </motion.div>

        {/* Plans grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative rounded-2xl p-8 flex flex-col ${
                plan.highlighted
                  ? "bg-indigo-600 text-white shadow-2xl shadow-indigo-200 ring-4 ring-indigo-500/20"
                  : "bg-white border border-slate-200 text-slate-900"
              }`}
            >
              {/* Most Popular badge */}
              {plan.badge && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1 rounded-full">
                  {plan.badge}
                </span>
              )}

              {/* Plan name */}
              <div className="mb-5">
                <p
                  className={`text-sm font-semibold uppercase tracking-widest mb-1 ${
                    plan.highlighted ? "text-indigo-200" : "text-slate-500"
                  }`}
                >
                  {plan.name}
                </p>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold">{plan.price}</span>
                  <span
                    className={`text-sm ${
                      plan.highlighted ? "text-indigo-200" : "text-slate-500"
                    }`}
                  >
                    /{plan.period}
                  </span>
                </div>
                <p
                  className={`mt-2 text-sm ${
                    plan.highlighted ? "text-indigo-200" : "text-slate-500"
                  }`}
                >
                  {plan.description}
                </p>
              </div>

              {/* Features list */}
              <ul className="flex flex-col gap-3 mb-8 flex-1">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                        plan.highlighted ? "text-indigo-200" : "text-indigo-500"
                      }`}
                      aria-hidden="true"
                    />
                    <span className={plan.highlighted ? "text-indigo-50" : "text-slate-700"}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA button */}
              <AuthCTAButton
                loggedInHref={
                  plan.name === "Free"
                    ? "/dashboard"
                    : "/dashboard/upgrade"
                }
                loggedOutHref="/login"
                className={`flex items-center justify-center gap-2 w-full font-semibold py-3 rounded-xl transition-all duration-200 ${
                  plan.highlighted
                    ? "bg-white text-indigo-600 hover:bg-indigo-50"
                    : "bg-indigo-600 text-white hover:bg-indigo-700"
                }`}
                >
                {plan.highlighted && (
                  <Zap className="w-4 h-4 fill-current" aria-hidden="true" />
                )}
                {plan.cta}
              </AuthCTAButton>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
