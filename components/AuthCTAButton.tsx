"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

interface AuthCTAButtonProps {
  loggedInHref?: string;
  loggedOutHref?: string;
  className?: string;
  children: React.ReactNode;
}

export default function AuthCTAButton({
  loggedInHref = "/dashboard",
  loggedOutHref = "/login",
  className = "",
  children,
}: AuthCTAButtonProps) {
  const [href, setHref] = useState(loggedOutHref);

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        setHref(loggedInHref);
      }
    });
  }, [loggedInHref]);

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}