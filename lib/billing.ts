/**
 * lib/billing.ts
 * Billing helpers — reads/writes the profiles table.
 * All functions are server-only (use in Server Actions / Route Handlers).
 */

import { createClient } from "@/lib/supabase/server";

export type Plan =
  | "free"
  | "pro_monthly"
  | "pro_lifetime";

export interface UserProfile {
  id: string;
  resume_upload_count: number | null;
  monthly_reset_date: string | null;
  created_at: string | null;
}

const FREE_MONTHLY_LIMIT = 3;

/** Fetch user profile, creating one if it doesn't exist */

export async function getUserProfile(userId: string): Promise<UserProfile> {
  const supabase = createClient();

  const { data, error } = await (supabase as any)
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();

  if (error) {
    throw new Error(`getUserProfile failed: ${error.message}`);
  }

  if (!data) {
    const { data: created, error: createErr } = await (supabase as any)
  .from("profiles")
  .insert({
    id: userId,
    resume_upload_count: 0,
  })
  .select()
  .single();

    if (createErr) {
      throw new Error(`Profile creation failed: ${createErr.message}`);
    }

    return created as UserProfile;
  }

  return data as UserProfile;
}

/** Get the user's current plan */
export async function getUserPlan(
  userId: string
): Promise<Plan> {
  const supabase = createClient();

  const { data, error } = await (supabase as any)
    .from("subscriptions")
    .select("plan")
    .eq("user_id", userId)
    .single();

  if (error || !data?.plan) {
    return "free";
  }

  const plan = String(data.plan);

  if (
    plan === "pro_monthly" ||
    plan === "pro_lifetime"
  ) {
    return plan;
  }

  return "free";
}

/** Check if a user can still upload (free limit or pro unlimited) */
export async function canUploadResume(
  userId: string
): Promise<{ allowed: boolean; reason?: string }> {
  const profile = await getUserProfile(userId);
const plan = await getUserPlan(userId);

if (
  plan === "pro_monthly" ||
  plan === "pro_lifetime"
) {
  return { allowed: true };
}

  const resetDate = new Date(
  profile.monthly_reset_date ?? new Date().toISOString()
);
  const now = new Date();
  const monthAgo = new Date(
    now.getFullYear(),
    now.getMonth() - 1,
    now.getDate()
  );

  if (resetDate < monthAgo) {
    await resetMonthlyUsage(userId);
    return { allowed: true };
  }

  if ((profile.resume_upload_count ?? 0) >= FREE_MONTHLY_LIMIT) {
    return {
      allowed: false,
      reason: `You've reached your free monthly limit of ${FREE_MONTHLY_LIMIT} resume checks. Upgrade to Pro for unlimited analysis.`,
    };
  }

  return { allowed: true };
}

/** Increment the resume upload count for free users */
export async function incrementResumeUsage(
  userId: string
): Promise<void> {
  const supabase = createClient();

  const { error } = await (supabase as any).rpc(
  "increment_resume_count",
  {
    user_id: userId,
  }
);

  if (error) {
    const profile = await getUserProfile(userId);

    await (supabase as any)
      .from("profiles")
      .update({
        resume_upload_count:
          (profile.resume_upload_count ?? 0) + 1,
      })
      .eq("id", userId);
  }
}

/** Reset monthly upload count */
export async function resetMonthlyUsage(
  userId: string
): Promise<void> {
  const supabase = createClient();

  await (supabase as any)
    .from("profiles")
    .update({
      resume_upload_count: 0,
      monthly_reset_date: new Date().toISOString(),
    })
    .eq("id", userId);
}

/** Upgrade user to pro after successful payment */
export async function upgradeUserToPro(
  userId: string,
  plan: "pro_monthly" | "pro_lifetime"
): Promise<void> {
  const supabase = createClient();

  const { error } = await (supabase as any)
  .from("subscriptions")
  .update({
    plan,
    status: "active",
  })
  .eq("user_id", userId);

  if (error) {
    console.error(
      "[upgradeUserToPro] Supabase error:",
      error
    );

    throw new Error(
      `Upgrade failed: ${error.message}`
    );
  }

  console.log(
    "[upgradeUserToPro] Successfully upgraded user:",
    userId,
    "to",
    plan
  );
}
