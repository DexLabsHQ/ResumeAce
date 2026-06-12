import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  getUserProfile,
  getUserPlan,
  resetDailyUsage,
} from "@/lib/billing";
import { FileText, Target, Zap, LogOut, LayoutDashboard } from "lucide-react";
import PlanBadge from "@/components/PlanBadge";

export default async function DashboardPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

let profile = await getUserProfile(user.id);
const plan = await getUserPlan(user.id);

// Keep dashboard usage in sync with daily reset logic
if (profile.daily_reset_date) {
  const lastResetDay =
    profile.daily_reset_date.split("T")[0];

  const today =
    new Date().toISOString().split("T")[0];

  if (lastResetDay !== today) {
    await resetDailyUsage(user.id);
    profile = await getUserProfile(user.id);
  }
}
  const isPro =
  plan === "pro_monthly" ||
  plan === "pro_lifetime";
  const displayName = user.user_metadata?.full_name as string | undefined;
  const firstName = displayName ? displayName.split(" ")[0] : null;
  const remaining = Math.max(0, 3 - (profile.resume_upload_count ?? 0));

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg text-indigo-600">
            <Zap className="w-4 h-4 fill-indigo-600" />
            ResumeAce AI
          </Link>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-sm text-slate-500 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5">
              <LayoutDashboard className="w-3.5 h-3.5" />
              {user.email}
            </div>
            <form action="/auth/signout" method="post">
              <button className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-red-600 border border-slate-200 hover:border-red-200 px-3 py-1.5 rounded-lg transition-colors">
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-8 flex items-center gap-3">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 mb-1">
              Welcome back{firstName ? `, ${firstName}` : ""}! 👋
            </h1>
            <p className="text-slate-500 text-sm">{user.email}</p>
          </div>
          <PlanBadge plan={plan} />
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Current Plan</p>
            <p className="text-2xl font-extrabold text-slate-900">
  {plan === "free"
    ? "Free"
    : plan === "pro_monthly"
    ? "Pro Monthly"
    : "Pro Lifetime"}
</p>
            {!isPro && (
              <Link href="/dashboard/upgrade" className="text-xs text-indigo-600 hover:underline mt-1 inline-block font-medium">
                Upgrade to Pro →
              </Link>
            )}
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Resume Checks</p>
            <p className="text-2xl font-extrabold text-slate-900">
              {isPro ? "Unlimited" : `${remaining} / 3 left`}
            </p>
            {!isPro && remaining === 0 && (
              <p className="text-xs text-red-500 mt-1 font-medium">Limit reached — <Link href="/dashboard/upgrade" className="underline">upgrade</Link></p>
            )}
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Account Status</p>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Active
            </span>
          </div>
        </div>

        <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-400 mb-4">Tools</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

          <Link href="/dashboard/resume"
            className="group bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col gap-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
              <FileText className="w-5 h-5 text-indigo-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-slate-900 mb-1">Resume Analysis</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Upload your resume and get ATS score, keyword gaps, and improvement suggestions.
              </p>
            </div>
            <span className="text-sm text-indigo-600 font-semibold flex items-center gap-1">
              Get started →
            </span>
          </Link>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col gap-4 opacity-70">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
              <Target className="w-5 h-5 text-slate-500" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-slate-900 mb-1">Interview Prep</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Personalised interview questions based on your resume and target role.
              </p>
            </div>
            <span className="text-xs font-semibold bg-slate-100 text-slate-500 px-3 py-1 rounded-full self-start">
              Coming soon
            </span>
          </div>

          <Link href="/dashboard/upgrade"
            className="bg-gradient-to-br from-indigo-600 to-blue-600 rounded-2xl shadow-sm p-6 hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white fill-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-white mb-1">
  {plan === "pro_lifetime"
    ? "You're on Lifetime ✨"
    : isPro
    ? "You're on Pro ✨"
    : "Upgrade to Pro"}
</h3>

<p className="text-sm text-indigo-100 leading-relaxed">
  {isPro
    ? "Unlimited checks, advanced AI, and all future features."
    : "Unlimited checks, cover letters, LinkedIn summary & more."}
</p>
            </div>
            <span className="text-sm text-white/80 font-semibold flex items-center gap-1">
              {isPro ? "View plan →" : "View plans →"}
            </span>
          </Link>

        </div>
      </main>
    </div>
  );
}
