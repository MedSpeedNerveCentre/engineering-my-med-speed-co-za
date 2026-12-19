import React from "react";
import { ECOSYSTEM_MODULES } from "@/lib/directoryData";

const AUDIENCES = ["Individuals", "Clinicians", "Organisations", "Partners"];

const STATUS_TONE = {
  preview: "text-cyan-200",
  private: "text-amber-200",
  future: "text-slate-400",
};

export default function Organogram() {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-950/40 p-5 sm:p-8">
      <div className="mx-auto max-w-md rounded-2xl border border-cyan-300/30 bg-cyan-400/10 px-5 py-4 text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-200/80">
          Baseline structure
        </p>
        <p className="font-display mt-1 text-lg font-semibold text-white">MyMedSpeed</p>
        <p className="mt-1 text-xs text-slate-300">One platform, one account, one record</p>
      </div>

      <ol className="mt-4 space-y-3 border-l border-white/15 pl-5 sm:pl-6">
        {ECOSYSTEM_MODULES.map((module) => (
          <li
            key={module.id}
            className="relative rounded-xl border border-white/10 bg-white/[0.03] p-4"
          >
            <span
              className="absolute -left-5 top-6 h-px w-5 bg-white/15 sm:-left-6 sm:w-6"
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-display text-sm font-semibold text-white">{module.name}</span>
              <span
                className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${
                  STATUS_TONE[module.status] || STATUS_TONE.future
                }`}
              >
                {module.statusLabel}
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">{module.summary}</p>
          </li>
        ))}
        <li className="relative rounded-xl border border-dashed border-white/10 p-4">
          <span
            className="absolute -left-5 top-6 h-px w-5 bg-white/15 sm:-left-6 sm:w-6"
            aria-hidden="true"
          />
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            Served by every module
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {AUDIENCES.map((audience) => (
              <li
                key={audience}
                className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-slate-300"
              >
                {audience}
              </li>
            ))}
          </ul>
        </li>
      </ol>

      <p className="mt-4 text-xs leading-relaxed text-slate-500">
        Modules are opened one at a time. Only the Healthcare E-Directory is open to invited
        preview users; AI Coach and MedSpeedGO stay behind the line until they are deliberately
        released.
      </p>
    </div>
  );
}