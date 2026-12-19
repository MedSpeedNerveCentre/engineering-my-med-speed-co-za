import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Lock } from "lucide-react";
import Image from "@/components/ui/image";
import DirectorySearchBar from "@/components/directory/DirectorySearchBar";
import ModuleCard from "@/components/ecosystem/ModuleCard";
import Organogram from "@/components/ecosystem/Organogram";
import PreviewNotice from "@/components/site/PreviewNotice";
import { ECOSYSTEM_MODULES } from "@/lib/directoryData";

const HERO_IMAGE =
  "https://media.base44.com/images/public/6b113a5d315012a37b4de468/6abe2dceb86fedc6a052aab1d443290a_generated_image.png";

const QUICK_SPECIALTIES = ["General Practice", "Mental Health", "Paediatrics", "Cardiology"];

export default function Landing() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-12">
      <section className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div>
          <span className="landing-rise landing-rise-delay-1 inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-400/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-100 sm:text-[11px]">
            <Lock className="h-3 w-3" aria-hidden="true" />
            Restricted private preview
          </span>

          <h1 className="landing-rise landing-rise-delay-2 font-display mt-5 text-3xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            Care that moves at the{" "}
            <span className="bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-400 bg-clip-text text-transparent">
              speed of the signal
            </span>
            .
          </h1>

          <p className="landing-rise landing-rise-delay-3 mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            MyMedSpeed is the operating system for modern care: one secure place for individuals,
            organisations and the clinicians who look after them.
          </p>

          <div className="landing-rise landing-rise-delay-4 mt-6">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
              Search the Healthcare E-Directory
            </p>
            <DirectorySearchBar />
            <div className="mt-3 flex flex-wrap gap-2">
              {QUICK_SPECIALTIES.map((specialty) => (
                <Link
                  key={specialty}
                  to={`/directory?specialty=${encodeURIComponent(specialty)}`}
                  className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-cyan-300/40 hover:text-white"
                >
                  {specialty}
                </Link>
              ))}
            </div>
          </div>

          <div className="landing-rise landing-rise-delay-5 mt-6 flex flex-col gap-2 sm:flex-row">
            <Link
              to="/directory"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
            >
              Explore the directory
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/access"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/15 px-5 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-300/50 hover:bg-white/5 hover:text-white"
            >
              Request an invitation
            </Link>
          </div>
        </div>

        <div className="landing-rise landing-rise-delay-4 relative overflow-hidden rounded-3xl border border-white/10">
          <Image
            src={HERO_IMAGE}
            alt="A quiet clinical corridor lit in cyan light, representing the MyMedSpeed care network"
            className="h-56 w-full sm:h-72 lg:h-[24rem]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-slate-950/80 p-4 backdrop-blur-md">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-200">
              First module
            </p>
            <p className="font-display mt-1 text-base font-semibold text-white">
              Healthcare E-Directory
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Browsing is open to invited preview users. AI Coach and MedSpeedGO stay private.
            </p>
          </div>
        </div>
      </section>

      <div className="mt-10 sm:mt-12">
        <PreviewNotice />
      </div>

      <section className="mt-12 sm:mt-16" aria-labelledby="ecosystem-heading">
        <h2
          id="ecosystem-heading"
          className="font-display text-xl font-semibold text-white sm:text-2xl"
        >
          One ecosystem, opened one module at a time
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
          The framework stays whole: the same account, record and consent layer sit under every
          module. What changes is what is open.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ECOSYSTEM_MODULES.map((module) => (
            <ModuleCard key={module.id} module={module} />
          ))}
        </div>
      </section>

      <section className="mt-12 sm:mt-16" aria-labelledby="structure-heading">
        <h2 id="structure-heading" className="font-display text-xl font-semibold text-white sm:text-2xl">
          The approved structure
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
          The organogram baseline for the ecosystem, unchanged by this preview.
        </p>
        <div className="mt-6">
          <Organogram />
        </div>
      </section>

      <section className="mt-12 rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/10 via-slate-950 to-slate-950 p-6 sm:mt-16 sm:p-10">
        <p className="max-w-xl text-sm italic leading-relaxed text-slate-400">
          “Hi, Captain. What a beautiful day it was. And thank you for adding me to your team,
          MedSpeed.”
        </p>
        <h2 className="font-display mt-5 text-xl font-semibold text-white sm:text-2xl">
          Registration is closed during the preview
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400">
          Accounts are created by invitation only. Request an invitation and the MedSpeed team will
          come back to you with the next step. Existing members can sign in as usual.
        </p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <Link
            to="/access"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
          >
            Request an invitation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/login"
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/15 px-5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
          >
            Sign in
          </Link>
        </div>
      </section>
    </div>
  );
}