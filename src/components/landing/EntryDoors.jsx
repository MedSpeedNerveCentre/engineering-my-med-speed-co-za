import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Building2, UserRound } from "lucide-react";

const DOORS = [
  {
    audience: "individual",
    icon: UserRound,
    eyebrow: "Individuals",
    title: "Care for you and your family",
    description:
      "Reviewed clinicians, practices and services you can consult or be introduced to.",
    points: [
      "Doctors, therapists, dentists and more",
      "Verified profiles only",
      "Introductions handled by the team",
    ],
    cta: "Enter as an individual",
    accent: "cyan",
  },
  {
    audience: "organisation",
    icon: Building2,
    eyebrow: "Organisations",
    title: "Partners for your practice or team",
    description:
      "Services and specialists your clinic, practice, scheme or workplace can work with.",
    points: [
      "Diagnostics, pharmacy and allied services",
      "Referral-ready profiles",
      "Introductions handled by the team",
    ],
    cta: "Enter as an organisation",
    accent: "indigo",
  },
];

const ACCENT = {
  cyan: {
    card: "hover:border-cyan-300/50",
    wash: "from-cyan-400/15",
    icon: "border-cyan-300/30 bg-cyan-400/15 text-cyan-100",
    eyebrow: "text-cyan-200",
    arrow: "text-cyan-200",
    dot: "bg-cyan-300",
  },
  indigo: {
    card: "hover:border-indigo-300/50",
    wash: "from-indigo-400/15",
    icon: "border-indigo-300/30 bg-indigo-400/15 text-indigo-100",
    eyebrow: "text-indigo-200",
    arrow: "text-indigo-200",
    dot: "bg-indigo-300",
  },
};

export default function EntryDoors() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {DOORS.map((door) => {
        const Icon = door.icon;
        const accent = ACCENT[door.accent];
        return (
          <Link
            key={door.audience}
            to={`/directory?audience=${door.audience}`}
            className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:bg-white/[0.07] sm:p-7 ${accent.card}`}
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b to-transparent ${accent.wash}`}
            />
            <span className="relative flex items-center gap-3">
              <span
                className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accent.icon}`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span
                className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${accent.eyebrow}`}
              >
                {door.eyebrow}
              </span>
            </span>

            <span className="font-display relative mt-4 text-lg font-semibold text-white sm:text-xl">
              {door.title}
            </span>
            <span className="relative mt-2 text-sm leading-relaxed text-slate-400">
              {door.description}
            </span>

            <span className="relative mt-4 flex flex-col gap-1.5">
              {door.points.map((point) => (
                <span key={point} className="flex items-start gap-2 text-xs text-slate-300">
                  <span
                    aria-hidden="true"
                    className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${accent.dot}`}
                  />
                  {point}
                </span>
              ))}
            </span>

            <span
              className={`relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${accent.arrow}`}
            >
              {door.cta}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </Link>
        );
      })}
    </div>
  );
}