import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Lock } from "lucide-react";
import ModuleCard from "@/components/ecosystem/ModuleCard";
import Organogram from "@/components/ecosystem/Organogram";
import PreviewNotice from "@/components/site/PreviewNotice";
import { ECOSYSTEM_MODULES } from "@/lib/directoryData";

const STAGES = [
  {
    title: "One framework, kept whole",
    body: "Identity, records and consent stay shared underneath every module, so nothing has to be rebuilt when a module opens.",
  },
  {
    title: "One module opens first",
    body: "The Healthcare E-Directory is the only module in front of invited users. It stays curated, reviewed and free of public posting.",
  },
  {
    title: "The rest stays private",
    body: "AI Coach and MedSpeedGO remain behind the line. They open on their own timeline, not with this preview.",
  },
];

export default function Ecosystem() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-12">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-400/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-100 sm:text-[11px]">
          <Lock className="h-3 w-3" aria-hidden="true" />
          Whole-ecosystem framework
        </span>
        <h1 className="font-display mt-5 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
          Three modules, one baseline
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-300">
          MyMedSpeed is built as an ecosystem, not a single site. The organogram baseline below is
          unchanged; only the Healthcare E-Directory is open to invited preview users.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ECOSYSTEM_MODULES.map((module) => (
          <ModuleCard key={module.id} module={module} detailed />
        ))}
      </div>

      <section className="mt-12" aria-labelledby="stages-heading">
        <h2 id="stages-heading" className="font-display text-xl font-semibold text-white sm:text-2xl">
          How the preview is being opened
        </h2>
        <ol className="mt-5 grid gap-4 sm:grid-cols-3">
          {STAGES.map((stage, index) => (
            <li key={stage.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <span className="font-display text-xs font-semibold text-cyan-200">
                0{index + 1}
              </span>
              <h3 className="font-display mt-2 text-base font-semibold text-white">{stage.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{stage.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12" aria-labelledby="organogram-heading">
        <h2 id="organogram-heading" className="font-display text-xl font-semibold text-white sm:text-2xl">
          Approved organogram baseline
        </h2>
        <div className="mt-5">
          <Organogram />
        </div>
      </section>

      <div className="mt-10">
        <PreviewNotice />
      </div>

      <div className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/10 via-slate-950 to-slate-950 p-6 sm:p-8">
        <h2 className="font-display text-lg font-semibold text-white sm:text-xl">
          Want to see the directory first?
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400">
          Browsing is open to invited preview users. Access requests are reviewed by the MedSpeed
          team; registration itself stays closed.
        </p>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <Link
            to="/directory"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
          >
            Open the directory
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/access"
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/15 px-5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
          >
            Request an invitation
          </Link>
        </div>
      </div>
    </div>
  );
}