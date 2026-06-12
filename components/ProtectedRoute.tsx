"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/**
 * components/ProtectedRoute.tsx
 *
 * Client-side auth guard.
 * Note: The middleware already protects routes server-side.
 * Use this component as an additional client-side layer when you
 * need instant redirect without a server round-trip — e.g. if you
 * ever add client-rendered protected pages in later phases.
 *
 * Usage:
 *   <ProtectedRoute>
 *     <YourPageContent />
 *   </ProtectedRoute>
 */
export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    // Check session once on mount
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) {
        router.replace("/login");
      } else {
        setChecking(false);
      }
    });

    // Also listen for auth state changes (logout in another tab etc.)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) router.replace("/login");
    });

    return () => subscription.unsubscribe();
  }, [router]);

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-6 h-6 text-indigo-600 animate-spin" aria-label="Loading..." />
      </div>
    );
  }

  return <>{children}</>;
}
