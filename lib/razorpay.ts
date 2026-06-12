/**
 * lib/razorpay.ts
 * Razorpay server-side helpers.
 * Uses existing env vars: RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET
 */

import crypto from "crypto";

export const PLANS = {
  pro_monthly: {
    amount: 9900,       // paise (₹99)
    currency: "INR",
    label: "Pro Monthly",
  },
  pro_lifetime: {
    amount: 149900,     // paise (₹1499)
    currency: "INR",
    label: "Pro Lifetime",
  },
} as const;

export type PlanKey = keyof typeof PLANS;

/** Create a Razorpay order via REST API (no SDK needed) */
export async function createRazorpayOrder(planKey: PlanKey) {
  const plan = PLANS[planKey];
  const keyId     = process.env.RAZORPAY_KEY_ID!;
  const keySecret = process.env.RAZORPAY_KEY_SECRET!;

  const body = JSON.stringify({
    amount:   plan.amount,
    currency: plan.currency,
    receipt:  `receipt_${Date.now()}`,
  });

  const response = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization:  `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}`,
    },
    body,
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Razorpay order creation failed: ${err}`);
  }

  return response.json() as Promise<{ id: string; amount: number; currency: string }>;
}

/** Verify Razorpay payment signature */
export function verifyPaymentSignature(
  orderId: string,
  paymentId: string,
  signature: string
): boolean {
  const keySecret = process.env.RAZORPAY_KEY_SECRET!;
  const body      = `${orderId}|${paymentId}`;
  const expected  = crypto
    .createHmac("sha256", keySecret)
    .update(body)
    .digest("hex");
  return expected === signature;
}
