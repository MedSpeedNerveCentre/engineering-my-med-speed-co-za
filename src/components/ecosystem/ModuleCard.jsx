import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Lock, Sparkles, Stethoscope, Navigation } from "lucide-react";

const ICONS = {
  directory: Stethoscope,
  coach: Sparkles,
  go: Navigation,
};

const TONES = {
  preview: {
    chip: "border-cyan-300/30 bg-cyan-400/10 text-cyan-100",
    surface: "border-cyan-300/30 bg-cyan-400/[0.06]",
  },
  private: {
    chip: "border-amber-300/30 bg-amber-400/10 text-amber-100",
    surface: "border-white/10 bg-white/[0.03]",
  },
  future: {
    chip: "border-white/15 bg-white/5 text-slate-300",
    surface: "border-white/10 bg-white/[0.02]",
  },
};

export default function ModuleCard({ module, detailed = false }) {
  const Icon = ICONS[module.iconKey] || Stethoscope;
  const tone = TONES[module.status] || TONES.future;

  return (
    <div className={`flex h-full flex-col rounded-2xl border p-5 ${tone.surface}`}>
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-cyan-200">
          <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
        </span>
        <span
          className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${tone.chip}`}
        >
          {module.statusLabel}
        </span>
      </div>

      <h3 className="font-display mt-4 text-lg font-semibold text-white">{module.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">{module.summary}</p>

      {detailed && <p className="mt-3 text-sm leading-relaxed text-slate-400">{module.detail}</p>}

      <ul className="mt-4 space-y-1.5 text-sm text-slate-300">
        {module.bullets.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-300/70" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-5">
        {module.to ? (
          <Link
            to={module.to}
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
          >
            {module.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-400">
            <Lock className="h-4 w-4" aria-hidden="true" />
            Not open in this preview
          </span>
        )}
      </div>
    </div>
  );
}