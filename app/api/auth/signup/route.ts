import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { email, password, fullName } = await request.json();
  const cookieStore = cookies();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        set(name: string, value: string, options: Record<string, unknown>) {
          cookieStore.set({ name, value, ...options });
        },
        remove(name: string, options: Record<string, unknown>) {
          cookieStore.set({ name, value: "", ...options });
        },
      },
    }
  );

  // 1. Create auth user
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } },
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  if (!data.user) {
    return NextResponse.json({ error: "Signup failed" }, { status: 400 });
  }

  // 2. Insert profile rows using service client (bypasses RLS timing issue)
  await supabase.from("users").upsert(
    { id: data.user.id, email, full_name: fullName },
    { onConflict: "id" }
  );

  await supabase.from("subscriptions").insert({
    user_id: data.user.id,
    plan: "free",
    status: "active",
  });

  return NextResponse.json({ user: data.user }, { status: 200 });
}
