"use client";

import { Check, Loader2 } from "lucide-react";
import { useState } from "react";

interface PricingCardProps {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
  planKey: "free" | "pro_monthly" | "pro_lifetime";
  isCurrent?: boolean;
}

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function PricingCard({
  name, price, period, description, features,
  highlighted, badge, planKey, isCurrent,
}: PricingCardProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState<string | null>(null);

  const handleUpgrade = async () => {
    if (planKey === "free" || isCurrent) return;
    setLoading(true);
    setError(null);

    try {
      // Load Razorpay script
      await new Promise<void>((resolve, reject) => {
        if (window.Razorpay) { resolve(); return; }
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload  = () => resolve();
        script.onerror = () => reject(new Error("Failed to load Razorpay"));
        document.body.appendChild(script);
      });

      // Create order
      const res = await fetch("/api/payments/create-order", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ plan: planKey }),
      });

      const order = await res.json();
      if (!res.ok) throw new Error(order.error ?? "Order creation failed");

      // Open Razorpay checkout
      await new Promise<void>((resolve, reject) => {
        const rzp = new window.Razorpay({
          key:         order.keyId,
          amount:      order.amount,
          currency:    order.currency,
          order_id:    order.orderId,
          name:        "ResumeAce AI",
          description: `${name} Plan`,
          theme:       { color: "#4f46e5" },
          handler: async (response: any) => {
            try {
              // Validate Razorpay response before sending to verify endpoint
              if (!response.razorpay_order_id || !response.razorpay_payment_id || !response.razorpay_signature) {
                throw new Error("Incomplete payment response from Razorpay");
              }

              const verifyRes = await fetch("/api/payments/verify", {
                method:  "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                plan: planKey,
              }),
              });

              const result = await verifyRes.json();
              
              if (!verifyRes.ok) {
                throw new Error(result.error ?? `Verification failed (${verifyRes.status})`);
              }

              if (!result.success || !result.upgraded) {
                throw new Error(result.error ?? "Upgrade was not confirmed by server");
              }

              // Resolve BEFORE navigation so the Promise settles cleanly
              resolve();
              // Reload to reflect new plan
              window.location.href = "/dashboard?upgraded=1";
            } catch (e: any) {
              reject(e);
            }
          },
          modal: {
            ondismiss: () => resolve(),
          },
        });
        rzp.open();
      });

    } catch (err: any) {
      console.error("[PricingCard] Payment flow error:", err);
      setError(err.message ?? "Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`relative rounded-2xl flex flex-col p-7 ${
      highlighted
        ? "bg-indigo-600 text-white shadow-2xl ring-4 ring-indigo-500/20"
        : "bg-white border border-slate-200 text-slate-900"
    }`}>
      {badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
          {badge}
        </span>
      )}

      <div className="mb-5">
        <p className={`text-xs font-semibold uppercase tracking-widest mb-1 ${highlighted ? "text-indigo-200" : "text-slate-500"}`}>
          {name}
        </p>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-extrabold">{price}</span>
          <span className={`text-sm ${highlighted ? "text-indigo-200" : "text-slate-400"}`}>
            {period}
          </span>
        </div>
        <p className={`text-sm mt-2 ${highlighted ? "text-indigo-200" : "text-slate-500"}`}>
          {description}
        </p>
      </div>

      <ul className="flex flex-col gap-2.5 mb-7 flex-1">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm">
            <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${highlighted ? "text-indigo-200" : "text-indigo-500"}`} />
            <span className={highlighted ? "text-indigo-50" : "text-slate-700"}>{f}</span>
          </li>
        ))}
      </ul>

      {error && (
        <p className="text-xs text-red-300 mb-3">{error}</p>
      )}

      <button
  onClick={handleUpgrade}
  disabled={loading || isCurrent}
  className={`w-full flex items-center justify-center gap-2 font-semibold py-3 rounded-xl transition-all ${
    isCurrent
      ? highlighted
        ? "bg-white/20 text-white cursor-default"
        : "bg-slate-100 text-slate-500 cursor-default"
      : highlighted
      ? "bg-white text-indigo-700 hover:bg-indigo-50"
      : "bg-indigo-600 text-white hover:bg-indigo-700"
  }`}
>
  {loading && <Loader2 className="w-4 h-4 animate-spin" />}

  {isCurrent
    ? "Current Plan"
    : loading
    ? "Processing..."
    : planKey === "free"
    ? "Free Plan"
    : planKey === "pro_monthly"
    ? "Upgrade Monthly"
    : "Get Lifetime Access"}
</button>
    </div>
  );
}