import Link from "next/link";
import { ArrowLeft, Zap } from "lucide-react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getUserPlan } from "@/lib/billing";
import PricingCard from "@/components/PricingCard";

const PLANS = [
  {
    planKey: "free" as const,
    name: "Free",
    price: "₹0",
    period: "forever",
    description: "Get started and try the product.",
    features: [
      "3 resume checks per month",
      "ATS score analysis",
      "AI summary",
      "Basic JD matcher",
    ],
    highlighted: false,
  },
  {
    planKey: "pro_monthly" as const,
    name: "Pro Monthly",
    price: "₹99",
    period: "/month",
    description: "For active job seekers.",
    features: [
      "Unlimited resume checks",
      "Advanced JD matcher",
      "AI-tailored resume suggestions",
      "Bullet point rewriter",
      "Stronger ATS suggestions",
      "Priority support",
    ],
    highlighted: false,
  },
  {
    planKey: "pro_lifetime" as const,
    name: "Pro Lifetime",
    price: "₹1499",
    period: "one-time",
    description: "Pay once, use forever.",
    features: [
      "Everything in Pro Monthly",
      "All future updates included",
      "Lifetime access",
      "Best value for placement season",
    ],
    highlighted: true,
    badge: "Most Popular",
  },
];

export default async function UpgradePage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const plan = await getUserPlan(user.id);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg text-indigo-600">
            <Zap className="w-4 h-4 fill-indigo-600" />
            ResumeAce AI
          </Link>
          <Link href="/dashboard" className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600 transition">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-14">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500 mb-3 block">Pricing</span>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-3">
            Simple, transparent pricing
          </h1>
          <p className="text-slate-500 max-w-xl mx-auto">
            Built for Indian students. Cancel anytime. No hidden fees.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {PLANS.map((p) => (
            <PricingCard
              key={p.planKey}
              {...p}
              isCurrent={
  plan === p.planKey
}
            />
          ))}
        </div>

        <p className="text-center text-xs text-slate-400 mt-8">
          Payments processed securely via Razorpay. 100% safe.
        </p>
      </main>
    </div>
  );
}
