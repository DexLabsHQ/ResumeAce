import type { Metadata } from "next";

const BASE_URL = "https://resume-ace-eight.vercel.app";
const SITE_NAME = "ResumeAce AI";
const DEFAULT_DESCRIPTION =
  "AI-powered resume checker for Indian students and freshers. Get ATS score, keyword gaps, and career roadmaps instantly.";

interface SEOProps {
  title: string;
  description?: string;
  path?: string;
  image?: string;
}

export function generateMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "",
  image = "/og-image.png",
}: SEOProps): Metadata {
  const url = `${BASE_URL}${path}`;
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(BASE_URL),
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      images: [{ url: image, width: 1200, height: 630 }],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
    robots: { index: true, follow: true },
  };
}
