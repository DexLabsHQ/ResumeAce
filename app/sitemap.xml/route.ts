import { BLOG_POSTS } from "@/lib/blog/posts";

const BASE = "https://resume-ace-eight.vercel.app";

const STATIC_ROUTES = [
  "",
  "/login",
  "/blog",
  "/resume-template/bca",
  "/resume-template/mca",
  "/resume-template/btech",
  "/resume-template/bba",
  "/career-roadmap/software-engineer",
  "/career-roadmap/data-analyst",
  "/career-roadmap/ml-engineer",
  "/interview-questions/software-engineer",
  "/interview-questions/data-analyst",
  "/interview-questions/ml-engineer",
  "/ats-score/fresher",
  "/ats-score/internship",
  "/ats-score/experienced",
];

export async function GET() {
  const blogUrls = BLOG_POSTS.map(
    (p) => `  <url><loc>${BASE}/blog/${p.slug}</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>`
  );

  const staticUrls = STATIC_ROUTES.map(
    (r) => `  <url><loc>${BASE}${r}</loc><changefreq>weekly</changefreq><priority>${r === "" ? "1.0" : "0.8"}</priority></url>`
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticUrls.join("\n")}
${blogUrls.join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml" },
  });
}