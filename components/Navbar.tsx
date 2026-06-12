"use client";

import { useState, useEffect } from "react";
import { Menu, X, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: "Features", href: "#features" },
  { label: "Pricing",  href: "#pricing"  },
  { label: "FAQ",      href: "#faq"      },
];

/**
 * Navbar
 * - Sticky, scroll-aware background
 * - Hamburger on mobile
 * - Auth-aware: shows Dashboard/Logout when logged in, Login/Get Started when not
 */
export default function Navbar() {
  const router = useRouter();
  const [isOpen,   setIsOpen]   = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user,     setUser]     = useState<User | null>(null);

  // ── Scroll listener ──
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── Resize listener — close mobile menu on desktop ──
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setIsOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // ── Auth state ──
  useEffect(() => {
    const supabase = createClient();

    // Get initial session
    supabase.auth.getUser().then(({ data: { user } }) => setUser(user));

    // Subscribe to auth changes (login/logout in any tab)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  // ── Logout ──
  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setIsOpen(false);
    router.push("/");
    router.refresh();
  };

  // ── Smooth scroll for hash links ──
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      setIsOpen(false);
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    } else {
      setIsOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-sm border-b border-slate-100"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* ── Logo ── */}
          <a href="/" className="flex items-center gap-2 font-bold text-xl text-indigo-600">
            <Zap className="w-5 h-5 fill-indigo-600" aria-hidden="true" />
            ResumeAce AI
          </a>

          {/* ── Desktop nav links ── */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* ── Desktop auth buttons ── */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              // ── Logged in ──
              <>
                <a
                  href="/dashboard"
                  className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors px-3 py-2"
                >
                  Dashboard
                </a>
                <button
                  onClick={handleLogout}
                  className="text-sm font-semibold border border-slate-200 hover:border-red-200 hover:text-red-600 text-slate-600 px-4 py-2 rounded-lg transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              // ── Logged out ──
              <>
                <a
                  href="/login"
                  className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors px-3 py-2"
                >
                  Login
                </a>
                <a
                  href="/login"
                  className="text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Get Started
                </a>
              </>
            )}
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* ── Mobile dropdown ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-white border-b border-slate-100"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-sm font-medium text-slate-700 hover:text-indigo-600 py-2 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <hr className="border-slate-100" />
              {user ? (
                <>
                  <a
                    href="/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="text-sm font-medium text-slate-700 py-2"
                  >
                    Dashboard
                  </a>
                  <button
                    onClick={handleLogout}
                    className="text-sm font-semibold border border-slate-200 text-slate-600 px-4 py-2.5 rounded-lg text-center hover:border-red-200 hover:text-red-600 transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <a
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="text-sm font-medium text-slate-600 py-2"
                  >
                    Login
                  </a>
                  <a
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="text-sm font-semibold bg-indigo-600 text-white px-4 py-2.5 rounded-lg text-center"
                  >
                    Get Started
                  </a>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
