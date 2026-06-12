"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, CheckCircle2, AlertCircle, Lightbulb,
  Sparkles, FileText, Search, Zap, Loader2,
} from "lucide-react";
import { matchJDAction } from "./actions";
import UpgradeBanner from "@/components/UpgradeBanner";
import type { JDMatchAnalysis } from "@/lib/gemini";
import type { FullAnalysisResult } from "@/app/dashboard/resume/actions.ts";

function ScoreRing({ score }: { score: number }) {
  const color    = score < 50 ? "#ef4444" : score < 75 ? "#f59e0b" : "#4f46e5";
  const progress = (score / 100) * 283;
  return (
    <div className="relative w-32 h-32">
      <svg className="w-32 h-32 -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" stroke="#e5e7eb" strokeWidth="8" fill="none" />
        <circle cx="50" cy="50" r="45" stroke={color} strokeWidth="8" fill="none"
          strokeDasharray="283" strokeDashoffset={283 - progress} strokeLinecap="round" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-3xl font-bold" style={{ color }}>{score}</div>
        <div className="text-sm text-slate-500">/100</div>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  const router = useRouter();
  const [data,     setData]     = useState<FullAnalysisResult | null>(null);
  const [isPro,    setIsPro]    = useState(false);
  const [jd,       setJd]       = useState("");
  const [jdMatch,  setJdMatch]  = useState<JDMatchAnalysis | null>(null);
  const [matching, setMatching] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("resumeAnalysis");
    if (!stored) { router.replace("/dashboard/resume"); return; }
    try {
      const parsed = JSON.parse(stored);
      setData(parsed);
      console.log("resumeAnalysis data:", parsed);
console.log("plan:", parsed?.plan);
      setIsPro(["pro_monthly", "pro_lifetime"].includes(parsed?.plan));
    } catch { router.replace("/dashboard/resume"); }
  }, [router]);

  const handleMatch = async () => {
    if (!jd.trim() || !data || matching) return;
    setMatching(true);
    try {
      const result = await matchJDAction(data.parsedResume, jd, data.rawText ?? "");
      setJdMatch(result);
    } catch {
      setJdMatch({ matchPercent: 0, matched: [], missing: [], recommendation: "Could not analyze this job description." });
    } finally {
      setMatching(false);
    }
  };

  if (!data) return null;
  const { aiAnalysis, atsScore } = data;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-indigo-600">
            <Zap className="w-4 h-4 fill-indigo-600" /> ResumeAce AI
          </Link>
          <Link href="/dashboard/resume" className="flex items-center gap-2 text-sm text-slate-500">
            <ArrowLeft className="w-4 h-4" /> Analyse Another
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10 space-y-6">

        {/* Upgrade banner for free users */}
        {!isPro && <UpgradeBanner />}

        {/* Score */}
        <div className="bg-white rounded-2xl border p-6 flex gap-6 items-center">
          <ScoreRing score={aiAnalysis.score} />
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <h2 className="font-bold">AI Analysis Summary</h2>
            </div>
            <p className="text-slate-600 leading-relaxed">{aiAnalysis.summary}</p>
          </div>
        </div>

        {/* ATS */}
        <div className="bg-white rounded-2xl border p-6">
          <div className="flex gap-2 mb-4">
            <FileText className="w-4 h-4 text-indigo-600" />
            <h2 className="font-bold">ATS Structure Score — {atsScore.score}/100</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <p className="text-xs uppercase text-slate-400 mb-2">Strengths</p>
              {atsScore.strengths.length > 0
                ? atsScore.strengths.map((s, i) => <p key={i} className="text-sm text-emerald-700 mb-1">{s}</p>)
                : <p className="italic text-slate-400 text-sm">No ATS strengths detected yet.</p>}
            </div>
            <div>
              <p className="text-xs uppercase text-slate-400 mb-2">Missing Keywords</p>
              {atsScore.missingKeywords.length > 0
                ? <div className="flex flex-wrap gap-2">{atsScore.missingKeywords.map(k => <span key={k} className="bg-red-50 text-red-600 px-3 py-1 rounded-full text-xs">{k}</span>)}</div>
                : <p className="italic text-slate-400 text-sm">No missing ATS keywords detected.</p>}
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border p-6">
            <div className="flex gap-2 mb-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <h3 className="font-bold">Matched Skills</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {aiAnalysis.matchedSkills.map(s => <span key={s} className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-sm">{s}</span>)}
            </div>
          </div>
          <div className="bg-white rounded-2xl border p-6">
            <div className="flex gap-2 mb-3">
              <AlertCircle className="w-4 h-4 text-amber-500" />
              <h3 className="font-bold">Missing Skills</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {aiAnalysis.missingSkills.map(s => <span key={s} className="bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-sm">{s}</span>)}
            </div>
          </div>
        </div>
        {/* Suggestions */}
{isPro ? (
  <div className="bg-white rounded-2xl border p-6">
    <div className="flex gap-2 mb-4">
      <Lightbulb className="w-4 h-4 text-indigo-600" />
      <h2 className="font-bold">Improvement Suggestions</h2>
    </div>

    <div className="space-y-3">
      {[...atsScore.suggestions, ...aiAnalysis.suggestions]
        .slice(0, 5)
        .map((s, i) => (
          <div
            key={i}
            className="bg-slate-50 rounded-xl px-4 py-3 text-sm"
          >
            {s}
          </div>
        ))}
    </div>
  </div>
) : (
  <div className="bg-white rounded-2xl border p-6">
    <div className="flex gap-2 mb-4">
      <Lightbulb className="w-4 h-4 text-indigo-600" />
      <h2 className="font-bold">Improvement Suggestions</h2>
    </div>

    <p className="text-sm text-slate-500">
      Upgrade to Pro to unlock AI-powered improvement suggestions.
    </p>
  </div>
)}
        {/* JD Matcher */}
        <div className="bg-white rounded-2xl border p-6">
          <div className="flex gap-2 mb-3">
            <Search className="w-4 h-4 text-indigo-600" />
            <h2 className="font-bold">Job Description Matcher</h2>
          </div>
          <textarea rows={5} value={jd} onChange={e => setJd(e.target.value)}
            placeholder="Paste the job description here..."
            className="w-full border rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" />
          <button onClick={handleMatch} disabled={!jd.trim() || matching}
            className="mt-4 flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition">
            {matching && <Loader2 className="w-4 h-4 animate-spin" />}
            {matching ? "Analyzing..." : "Analyze Match"}
          </button>

          {jdMatch && (
            <div className="mt-6 space-y-4">
              <div className="flex items-baseline gap-3">
                <span className="text-5xl font-bold text-indigo-600">{jdMatch.matchPercent}%</span>
                <span className="text-slate-500">keyword match with this job description</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <p className="text-xs uppercase text-slate-400 mb-2">Matched</p>
                  <div className="flex flex-wrap gap-2">
                    {jdMatch.matched.map(k => <span key={k} className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs">{k}</span>)}
                  </div>
                </div>
                <div>
  <p className="text-xs uppercase text-slate-400 mb-2">
    {isPro ? "Missing" : "Advanced Analysis"}
  </p>

  {isPro ? (
    <div className="flex flex-wrap gap-2">
      {jdMatch.missing.map(k => (
        <span
          key={k}
          className="bg-red-50 text-red-600 px-3 py-1 rounded-full text-xs"
        >
          {k}
        </span>
      ))}
    </div>
  ) : (
    <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-700">
      Upgrade to Pro to see missing keywords and detailed JD analysis.
    </div>
  )}
</div>
              </div>
              <div className="bg-indigo-50 rounded-xl px-4 py-3 text-sm text-slate-700">
                {jdMatch.recommendation}
              </div>
            </div>
          )}
        </div>

      </main>
    </div>
  );
}
