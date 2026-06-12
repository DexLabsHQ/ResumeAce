import { Zap } from "lucide-react";

interface PlanBadgeProps {
  plan: string;
}

export default function PlanBadge({
  plan,
}: PlanBadgeProps) {
  if (plan === "pro_monthly") {
    return (
      <span className="inline-flex items-center gap-1 bg-indigo-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
        <Zap className="w-3 h-3 fill-white" />
        PRO
      </span>
    );
  }

  if (plan === "pro_lifetime") {
    return (
      <span className="inline-flex items-center gap-1 bg-purple-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
        <Zap className="w-3 h-3 fill-white" />
        LIFETIME
      </span>
    );
  }

  return (
    <span className="inline-flex items-center bg-slate-100 text-slate-600 text-xs font-semibold px-2.5 py-1 rounded-full">
      Free
    </span>
  );
}