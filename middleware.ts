import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * ResumeAce AI middleware
 *
 * Intentionally lightweight.
 *
 * Supabase auth is handled inside:
 * app/dashboard/page.tsx
 *
 * We do NOT check auth here because
 * middleware cookie/session handling can race in dev mode
 * and redirect valid users back to /login.
 */
export function middleware(
  request: NextRequest
) {
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};