import { notFound } from "next/navigation";
import Link from "next/link";
import { generateMetadata as genMeta } from "@/lib/seo";
import { BLOG_POSTS, getPostBySlug } from "@/lib/blog/posts";
import { ArrowLeft, ArrowRight, Clock, Tag } from "lucide-react";
import type { Metadata } from "next";
import AuthCTAButton from "@/components/AuthCTAButton";

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return genMeta({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
  });
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 2);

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

      <main className="max-w-3xl mx-auto px-6 py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-400 mb-8">
          <Link href="/" className="hover:text-indigo-600 transition">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-indigo-600 transition">Blog</Link>
          <span>/</span>
          <span className="text-slate-600 truncate">{post.title}</span>
        </nav>

        {/* Meta */}
        <div className="flex items-center gap-3 mb-4">
          <span className="flex items-center gap-1 text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
            <Tag className="w-3 h-3" />{post.category}
          </span>
          <span className="flex items-center gap-1 text-xs text-slate-400">
            <Clock className="w-3 h-3" />{post.readingTime}
          </span>
          <span className="text-xs text-slate-400">{post.publishDate}</span>
        </div>

        <h1 className="text-3xl font-extrabold text-slate-900 mb-4 leading-tight">{post.title}</h1>
        <p className="text-slate-500 text-lg mb-10 leading-relaxed">{post.description}</p>

        {/* Content */}
        <article className="space-y-8">
          {post.content.map((section, i) => (
            <section key={i}>
              <h2 className="text-xl font-bold text-slate-900 mb-3">{section.heading}</h2>
              <p className="text-slate-600 leading-relaxed">{section.body}</p>
            </section>
          ))}
        </article>

        {/* CTA */}
        <div className="mt-12 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-8 text-center">
          <h3 className="text-xl font-extrabold text-white mb-2">Check your resume with AI</h3>
          <p className="text-indigo-100 text-sm mb-5">Get an instant ATS score and actionable suggestions — free for Indian students.</p>
          <AuthCTAButton className="inline-flex items-center gap-2 bg-white text-indigo-700 font-bold px-6 py-3 rounded-xl hover:bg-indigo-50 transition">
          Try Free
          <ArrowRight className="w-4 h-4" />
          </AuthCTAButton>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-12">
            <h3 className="text-base font-bold text-slate-700 mb-4">Related Articles</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {related.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`}
                  className="bg-white rounded-xl border border-slate-100 p-4 hover:shadow-md transition">
                  <p className="font-semibold text-sm text-slate-900 mb-1 leading-snug">{p.title}</p>
                  <span className="text-xs text-indigo-600 flex items-center gap-1">Read <ArrowRight className="w-3 h-3" /></span>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8">
          <Link href="/blog" className="flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600 transition">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
        </div>
      </main>
    </div>
  );
}
