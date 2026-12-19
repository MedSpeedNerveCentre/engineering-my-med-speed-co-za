import React from "react";
import { Link } from "react-router-dom";
import { Lock } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 px-4 py-8 sm:px-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 text-sm text-slate-500">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link to="/directory" className="hover:text-slate-300">
            Healthcare E-Directory
          </Link>
          <Link to="/ecosystem" className="hover:text-slate-300">
            Ecosystem
          </Link>
          <Link to="/access" className="hover:text-slate-300">
            Request an invitation
          </Link>
          <Link to="/login" className="hover:text-slate-300">
            Sign in
          </Link>
        </div>
        <div className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-3 text-xs leading-relaxed">
          <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300/70" aria-hidden="true" />
          <p>
            Restricted private preview. Registration is closed and nothing on this site is
            published or live. AI Coach and MedSpeedGO remain private.
          </p>
        </div>
        <div className="flex flex-col gap-1 text-xs sm:flex-row sm:items-center sm:justify-between">
          <span>EngineeringMyMedSpeed.co.za</span>
          <span>© {new Date().getFullYear()} MyMedSpeed</span>
        </div>
      </div>
    </footer>
  );
}