import { createClient } from "@/lib/supabase/server";
import { upgradeUserToPro } from "@/lib/billing";
import { NextResponse } from "next/server";

export async function POST() {
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  await upgradeUserToPro(
  user.id,
  "pro_lifetime"
);

  return NextResponse.json({
    success: true,
  });
}