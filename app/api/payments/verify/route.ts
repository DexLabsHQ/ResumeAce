import { createClient } from "@/lib/supabase/server";
import { verifyPaymentSignature } from "@/lib/razorpay";
import { upgradeUserToPro } from "@/lib/billing";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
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

    const body = await req.json();

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      plan,
    } = body;

    // Validate required fields
    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      console.error(
        "[verify-payment] Missing payment fields:",
        {
          razorpay_order_id,
          razorpay_payment_id,
          razorpay_signature,
        }
      );

      return NextResponse.json(
        { error: "Missing payment fields" },
        { status: 400 }
      );
    }

    // Validate plan
    if (
      plan !== "pro_monthly" &&
      plan !== "pro_lifetime"
    ) {
      console.error(
        "[verify-payment] Invalid plan:",
        plan
      );

      return NextResponse.json(
        { error: "Invalid plan" },
        { status: 400 }
      );
    }

    const isDevelopment =
      process.env.NODE_ENV === "development";

    let isValid = false;

    if (isDevelopment) {
      console.log(
        "[verify-payment] Development mode - skipping signature verification"
      );

      isValid = true;
    } else {
      isValid = verifyPaymentSignature(
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature
      );

      console.log(
        "[verify-payment] Signature valid:",
        isValid
      );

      if (!isValid) {
        return NextResponse.json(
          {
            error:
              "Invalid payment signature",
          },
          {
            status: 400,
          }
        );
      }
    }

    if (!isValid) {
      return NextResponse.json(
        {
          error:
            "Payment verification failed",
        },
        {
          status: 400,
        }
      );
    }

    console.log(
      "[verify-payment] Upgrading user:",
      user.id,
      "to plan:",
      plan
    );

    await upgradeUserToPro(
      user.id,
      plan
    );

    return NextResponse.json({
      success: true,
      upgraded: true,
      plan,
      mode: isDevelopment
        ? "development"
        : "production",
    });
  } catch (err: any) {
    console.error(
      "[verify-payment] Unhandled error:",
      err
    );

    return NextResponse.json(
      {
        error:
          err.message ??
          "Verification failed",
      },
      {
        status: 500,
      }
    );
  }
}