import type { Metadata } from "next";
import Head from "next/head";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

/* ─── Fonts ──────────────────────────────────────────────────────── */
const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* ─── SEO Metadata ───────────────────────────────────────────────── */
export const metadata: Metadata = {
  title: "ResumeAce AI — AI Resume Checker for Indian Students & Freshers",
  description:
    "Upload your resume, paste a job description, and instantly improve your ATS score, missing keywords, and interview readiness. Built for Indian students and freshers.",

  verification: {
    google: "dRrcRz2eaG5L1HtM9yvFqsnmtIFK9d-Q_Lmruzi-28Q",
  },

  keywords: [
    "resume checker india",
    "ATS score",
    "AI resume",
    "freshers resume",
    "BCA MCA resume",
    "job seeker india",
  ],

  openGraph: {
    title: "ResumeAce AI",
    description: "AI-powered resume checker for Indian students and freshers",
    type: "website",
    locale: "en_IN",
  },

  twitter: {
    card: "summary_large_image",
    title: "ResumeAce AI",
    description: "AI-powered resume checker for Indian students and freshers",
  },

  robots: {
    index: true,
    follow: true,
  },
};

/* ─── Root Layout ────────────────────────────────────────────────── */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Head>
        <meta
          name="google-site-verification"
          content="dRrcRz2eaG5L1HtM9yvFqsnmtIFK9d-Q_Lmruzi-28Q"
        />
      </Head>

      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}