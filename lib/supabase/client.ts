import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/types/supabase";

/**
 * Browser-side Supabase client.
 *
 * createBrowserClient from @supabase/ssr is critical — unlike the plain
 * supabase-js client, it stores the session in COOKIES (not localStorage),
 * which means the middleware and Server Components can read it server-side.
 *
 * Always call this function fresh — do not cache the result in module scope
 * or the cookie store reference goes stale across navigations.
 */
export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
