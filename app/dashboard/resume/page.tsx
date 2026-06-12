import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ResumeUploadClient from "./ResumeUploadClient";

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Resume Analysis
          </h1>
          <p className="text-gray-500">
            Upload your resume to get an ATS compatibility score and personalized suggestions.
          </p>
        </div>

        <ResumeUploadClient />
      </main>
    </div>
  );
}