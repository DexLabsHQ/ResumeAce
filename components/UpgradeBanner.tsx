import Link from "next/link";
import { Zap } from "lucide-react";

export default function UpgradeBanner() {
  return (
    <div className="flex items-center justify-between gap-4 bg-indigo-50 border border-indigo-100 rounded-2xl px-5 py-4">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center flex-shrink-0">
          <Zap className="w-4 h-4 text-indigo-600 fill-indigo-600" />
        </div>
        <p className="text-sm text-slate-700">
          <span className="font-semibold text-indigo-700">Want unlimited resume checks</span> and AI resume tailoring?
        </p>
      </div>
      <Link
        href="/dashboard/upgrade"
        className="flex-shrink-0 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition"
      >
        Upgrade to Pro
      </Link>
    </div>
  );
}
