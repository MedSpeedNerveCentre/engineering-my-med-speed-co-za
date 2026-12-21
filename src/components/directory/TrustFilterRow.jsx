import React from "react";
import { BadgeCheck, UserCheck } from "lucide-react";

const base =
  "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors";

export default function TrustFilterRow({ verified, acceptingNew, onToggle }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Listing filters">
      <button
        type="button"
        aria-pressed={verified}
        onClick={() => onToggle("verified")}
        className={`${base} ${
          verified
            ? "border-cyan-300/50 bg-cyan-400/15 text-cyan-100"
            : "border-white/10 text-slate-300 hover:border-white/25 hover:text-white"
        }`}
      >
        <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
        Verified
      </button>
      <button
        type="button"
        aria-pressed={acceptingNew}
        onClick={() => onToggle("accepting")}
        className={`${base} ${
          acceptingNew
            ? "border-emerald-300/50 bg-emerald-400/15 text-emerald-100"
            : "border-white/10 text-slate-300 hover:border-white/25 hover:text-white"
        }`}
      >
        <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
        Accepting new patients
      </button>
    </div>
  );
}