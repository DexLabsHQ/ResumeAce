import { createClient } from "@/lib/supabase/server";
import { createRazorpayOrder, PLANS, type PlanKey } from "@/lib/razorpay";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { plan } = await req.json() as { plan: PlanKey };

    if (!plan || !PLANS[plan]) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    const order = await createRazorpayOrder(plan);

    return NextResponse.json({
      orderId:  order.id,
      amount:   order.amount,
      currency: order.currency,
      keyId:    process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      plan,
    });

  } catch (err: any) {
    console.error("[create-order]", err);
    return NextResponse.json({ error: err.message ?? "Order creation failed" }, { status: 500 });
  }
}
