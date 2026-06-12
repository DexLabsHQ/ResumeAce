"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { UploadCloud, FileText, X, Loader2 } from "lucide-react";
import { analyzeResumeAction } from "./actions";

export default function ResumeUploadClient() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] ?? null);
    setError(null);
  };

  const removeFile = () => {
    setFile(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleAnalyze = async () => {
    if (!file || loading) return;
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const result = await analyzeResumeAction(formData);

      if (!result.success) throw new Error(result.error);
      if (!result.data) throw new Error("No analysis data returned.");

      // Store results in sessionStorage for the results page
      sessionStorage.setItem("resumeAnalysis", JSON.stringify(result.data));
      window.location.href = "/dashboard/results";

    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8"
      >
        <h2 className="text-xl font-bold text-slate-900 mb-6">Upload Your Resume</h2>

        {/* Drop zone */}
        {!file && (
          <label className="border-2 border-dashed border-indigo-200 rounded-2xl p-10 flex flex-col items-center gap-3 cursor-pointer bg-indigo-50/40 hover:bg-indigo-50 transition">
            <UploadCloud className="w-10 h-10 text-indigo-500" />
            <p className="font-medium text-slate-700 text-sm">Click to upload PDF or DOCX</p>
            <p className="text-xs text-slate-400">Max 5MB</p>
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        )}

        {/* Selected file */}
        {file && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex items-center justify-between mb-2"
          >
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-indigo-600 flex-shrink-0" />
              <div>
                <p className="font-medium text-slate-900 text-sm">{file.name}</p>
                <p className="text-xs text-slate-400">{(file.size / 1024).toFixed(0)} KB</p>
              </div>
            </div>
            <button onClick={removeFile} className="text-slate-400 hover:text-red-500 transition">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}

        <button
          onClick={handleAnalyze}
          disabled={!file || loading}
          className="mt-6 w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-semibold py-3.5 transition"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          {loading ? "Analyzing your resume..." : "Analyze Resume"}
        </button>

        {error && (
          <p className="mt-4 text-sm text-red-600 font-medium bg-red-50 border border-red-100 rounded-xl px-4 py-3">
            {error}
          </p>
        )}
      </motion.div>

      {/* Info */}
      <div className="mt-4 grid grid-cols-3 gap-3 text-center">
        {["ATS Score", "Keyword Analysis", "AI Suggestions"].map((label) => (
          <div key={label} className="bg-white rounded-xl border border-slate-100 p-3">
            <p className="text-xs font-semibold text-slate-600">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
