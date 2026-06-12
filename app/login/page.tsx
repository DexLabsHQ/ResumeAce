import { Zap } from "lucide-react";
import AuthForm from "@/components/AuthForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login — ResumeAce AI",
  description: "Log in or create your free ResumeAce AI account.",
};

/**
 * app/login/page.tsx
 * Server Component wrapper — AuthForm handles all client interactivity.
 */
export default function LoginPage() {
  return (
    <main className="min-h-screen bg-slate-50 flex flex-col">

      {/* ── Top bar ── */}
      <header className="w-full px-4 py-4 border-b border-slate-100 bg-white">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <a
            href="/"
            className="flex items-center gap-2 font-bold text-xl text-indigo-600"
          >
            <Zap className="w-5 h-5 fill-indigo-600" aria-hidden="true" />
            ResumeAce AI
          </a>
          <a
            href="/"
            className="text-sm text-slate-500 hover:text-indigo-600 transition-colors"
          >
            ← Back to home
          </a>
        </div>
      </header>

      {/* ── Centered card ── */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">

          {/* Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">

            {/* Heading */}
            <div className="text-center mb-8">
              <h1 className="text-2xl font-extrabold text-slate-900 mb-2">
                Welcome to ResumeAce AI
              </h1>
              <p className="text-sm text-slate-500">
                India&apos;s AI resume checker for students &amp; freshers
              </p>
            </div>

            {/* Auth form (client component) */}
            <AuthForm />

          </div>

          {/* Footer note */}
          <p className="text-center text-xs text-slate-400 mt-6">
            By continuing you agree to our{" "}
            <a href="#" className="underline hover:text-slate-600">Terms</a>
            {" "}and{" "}
            <a href="#" className="underline hover:text-slate-600">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </main>
  );
}
