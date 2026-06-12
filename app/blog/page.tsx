import Link from "next/link";
import { generateMetadata } from "@/lib/seo";
import { BLOG_POSTS } from "@/lib/blog/posts";
import { ArrowRight, Clock, Tag } from "lucide-react";
import AuthCTAButton from "@/components/AuthCTAButton";

export const metadata = generateMetadata({
  title: "Career & Resume Blog for Indian Students",
  description: "Resume tips, career roadmaps, and job search guides for Indian freshers and students.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-lg text-indigo-600">⚡ ResumeAce AI</Link>
          <AuthCTAButton className="text-sm font-semibold bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
          Get Started Free
          </AuthCTAButton>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-14">
        <div className="mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500 mb-3 block">Resources</span>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-3">Career & Resume Blog</h1>
          <p className="text-slate-500 text-lg max-w-xl">
            Practical guides for Indian students and freshers — resume tips, career roadmaps, and job search strategies.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="flex items-center gap-1 text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
                  <Tag className="w-3 h-3" />{post.category}
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" />{post.readingTime}
                </span>
              </div>
              <h2 className="font-bold text-slate-900 text-base mb-2 flex-1 leading-snug">
                {post.title}
              </h2>
              <p className="text-sm text-slate-500 mb-4 leading-relaxed line-clamp-2">
                {post.description}
              </p>
              <span className="text-sm text-indigo-600 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                Read article <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-10 text-center">
          <h2 className="text-2xl font-extrabold text-white mb-3">Ready to check your resume?</h2>
          <p className="text-indigo-100 mb-6">Get an instant ATS score and improvement suggestions — free.</p>
          <AuthCTAButton className="inline-flex items-center gap-2 bg-white text-indigo-700 font-bold px-6 py-3 rounded-xl hover:bg-indigo-50 transition">
          Try Free Now
          <ArrowRight className="w-4 h-4" />
          </AuthCTAButton>
        </div>
      </main>
    </div>
  );
}
