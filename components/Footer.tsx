import { Zap } from "lucide-react";

/** Footer nav links */
const FOOTER_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

/**
 * Footer
 * Simple, clean — logo, nav links, copyright.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">

          {/* Logo */}
          <a
            href="/"
            className="flex items-center gap-2 font-bold text-lg text-white"
          >
            <Zap className="w-4 h-4 fill-indigo-500 text-indigo-500" aria-hidden="true" />
            ResumeAce AI
          </a>

          {/* Nav links */}
          <nav className="flex items-center gap-6">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <div className="text-center sm:text-right">
            <p className="text-sm text-slate-500">
              © {year} ResumeAce AI. All rights reserved.
            </p>

            <a
              href="mailto:resumeaceai@gmail.com"
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              Support: resumeaceai@gmail.com
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}
