import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function EntryCard({ icon: Icon, title, description, action, to, primary, delayClass = "" }) {
  const surface = primary
    ? "border-cyan-300/40 bg-cyan-400/10 shadow-2xl shadow-cyan-500/20 hover:bg-cyan-400/15"
    : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]";

  return (
    <div className={`h-full landing-rise ${delayClass}`}>
      <Link
        to={to}
        className={`group flex h-full flex-col justify-between gap-8 rounded-2xl border p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 ${surface}`}
      >
        <div>
          <span
            className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${
              primary ? "bg-cyan-400/20 text-cyan-100" : "bg-white/5 text-cyan-200"
            }`}
          >
            <Icon className="h-5 w-5" strokeWidth={1.8} />
          </span>
          <h2 className="font-display mt-5 text-xl font-semibold text-white">{title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">{description}</p>
        </div>
        <span
          className={`inline-flex items-center gap-2 text-sm font-medium ${
            primary ? "text-cyan-100" : "text-slate-200"
          }`}
        >
          {action}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </Link>
    </div>
  );
}